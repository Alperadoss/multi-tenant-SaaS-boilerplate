
import expressAsyncHandler from 'express-async-handler';
import { Location } from '../../models/locationModel.js';
import User from '../../models/userModel.js';

/**
 * PUT /admin/assign-locations-to-users
 * Assigns multiple locations to multiple users.
 */
const assignLocationsToUsers = expressAsyncHandler(async (req, res) => {
    const { userIds, locationIds } = req.body;

    try {
        if (!userIds || !Array.isArray(userIds) || userIds.length === 0) {
            return res.status(400).json({
                message: "User IDs are required and must be an array.",
                code: "USER_IDS_REQUIRED"
            });
        }

        if (!locationIds || !Array.isArray(locationIds) || locationIds.length === 0) {
            return res.status(400).json({
                message: "Location IDs are required and must be an array.",
                code: "LOCATION_IDS_REQUIRED"
            });
        }

        const adminUser = await User.findById(req.user._id);

        if (!adminUser || !adminUser.admin) {
            return res.status(403).json({ message: "Only admins can assign locations to users.", code: "ADMIN_REQUIRED" });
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

            for (const location of locations) {
                if (!user.accessedLocations.includes(location._id.toString())) {
                    user.accessedLocations.push(location._id);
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
                if (!location.allowedUsers.includes(userId)) {
                    location.allowedUsers.push(userId);
                    locationUpdated = true;
                }
            }

            if (locationUpdated) {
                await location.save();
                updatedLocations.push(location);
            }
        }

        if (updatedUsers.length === 0) {
            return res.status(200).json({
                message: "No users were assigned to any locations.",
                users: [],
                locations: [],
                code: "NO_USERS_ASSIGNED"
            });
        }

        res.status(200).json({
            message: `Successfully assigned ${updatedLocations.length} location(s) to ${updatedUsers.length} user(s).`,
            users: updatedUsers,
            locations: updatedLocations,
            code: "LOCATIONS_ASSIGNED_SUCCESS"
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error.", error, code: "SERVER_ERROR" });
    }
})

export { assignLocationsToUsers };
