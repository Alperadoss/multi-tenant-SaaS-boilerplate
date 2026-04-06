import expressAsyncHandler from "express-async-handler";
import User from "../../models/userModel.js"
import { Location } from "../../models/locationModel.js";
import { Company } from "../../models/companyModel.js";


const deleteUser = expressAsyncHandler(async (req, res) => {
    const { id } = req.body

    const user = await User.findOne({ _id: id })

    if (!user) return res.status(404).json({ message: "User not found", code: "USER_NOT_FOUND" })

    if (user.admin) return res.status(403).json({ message: "Admin users cannot be deleted!", code: "ADMIN_DELETE_FORBIDDEN" })

    try {
        await User.deleteOne({ _id: id })
        res.status(200).json({ message: "Account deleted successfully.", code: "USER_DELETED_SUCCESS" })
    } catch (error) {
        res.status(500).json({ message: "An unexpected error happened!", code: "SERVER_ERROR" })
    }
})


/**
 * DELETE /admin/location
 *
 * Deletes location from the company of the admin.
 * @argument locationId - string
 */

const deleteLocation = expressAsyncHandler(async (req, res) => {
    const { locationId } = req.params;

    try {

        const adminUser = await req.user;

        if (!adminUser.admin) {
            return res.status(403).json({ message: "Only admins can delete locations.", code: "ADMIN_REQUIRED" });
        }

        const location = await Location.findById(locationId);
        if (!location || location.companyId.toString() !== adminUser.companyId.toString()) {
            return res.status(404).json({ message: "Location not found or does not belong to your company.", code: "LOCATION_NOT_FOUND" });
        }

        await Location.findByIdAndDelete(locationId);

        // Remove the location from the company's locations array
        const company = await Company.findById(location.companyId);
        company.locations = company.locations.filter(id => id.toString() !== locationId);
        await company.save();

        res.status(200).json({ message: "Location deleted successfully.", code: "LOCATION_DELETED_SUCCESS" });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error.", error, code: "SERVER_ERROR" });
    }
})

/**
 * DELETE /admin/remove-locations-from-users
 * Removes multiple locations from users.
 */
const removeLocationsFromUsers = expressAsyncHandler(async (req, res) => {
    const { userIds, locationIds } = req.body;

    try {
        const adminUser = req.user;

        if (!adminUser.admin) {
            return res.status(403).json({ message: "Only admins can remove locations from users.", code: "ADMIN_REQUIRED" });
        }

        if (!locationIds || !Array.isArray(locationIds) || locationIds.length === 0) {
            return res.status(400).json({ message: "Location IDs are required and must be an array.", code: "LOCATION_IDS_REQUIRED" });
        }

        if (!userIds || !Array.isArray(userIds) || userIds.length === 0) {
            return res.status(400).json({ message: "User IDs are required and must be an array.", code: "USER_IDS_REQUIRED" });
        }

        const locations = await Location.find({ _id: { $in: locationIds } });

        if (locations.length !== locationIds.length) {
            return res.status(404).json({ message: "One or more locations not found.", code: "LOCATIONS_NOT_FOUND" });
        }

        for (const location of locations) {
            if (location.companyId.toString() !== adminUser.companyId.toString()) {
                return res.status(403).json({ message: "One or more locations do not belong to your company.", code: "LOCATIONS_NOT_AUTHORIZED" });
            }
        }

        const updatedUsers = [];
        const updatedLocations = [];

        for (let userId of userIds) {
            const user = await User.findById(userId, { password: false, resetPasswordToken: false, resetPasswordExpiration: false });
            if (!user || user.companyId.toString() !== adminUser.companyId.toString()) {
                return res.status(404).json({ message: `User with ID ${userId} not found or does not belong to your company.`, code: "USER_NOT_FOUND" });
            }

            let userUpdated = false;

            for (let locationId of locationIds) {
                if (user.accessedLocations.includes(locationId)) {
                    user.accessedLocations = user.accessedLocations.filter(id => id.toString() !== locationId);
                    userUpdated = true;
                }
            }

            if (userUpdated) {
                await user.save();
                updatedUsers.push(user);
            }
        }

        for (let location of locations) {
            let locationUpdated = false;

            for (let userId of userIds) {
                if (location.allowedUsers.includes(userId)) {
                    location.allowedUsers = location.allowedUsers.filter(id => id.toString() !== userId);
                    locationUpdated = true;
                }
            }

            if (locationUpdated) {
                await location.save();
                updatedLocations.push(location);
            }
        }

        res.status(200).json({
            message: "Locations successfully removed from users.",
            users: updatedUsers,
            locations: updatedLocations,
            code: "LOCATIONS_REMOVED_SUCCESS"
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error.", error, code: "SERVER_ERROR" });
    }
})



export { deleteUser, deleteLocation, removeLocationsFromUsers }
