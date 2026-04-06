import expressAsyncHandler from "express-async-handler";
import User from "../../models/userModel.js"
import { Company } from "../../models/companyModel.js";
import { Location } from "../../models/locationModel.js";

const createUser = expressAsyncHandler(async (req, res) => {
    const { name, email, password } = req.body;
    const userExists = await User.findOne({ email });

    if (userExists) {
        res.status(409).json({
            message: "A user with this email already exists, please try using another email!",
            code: "USER_ALREADY_EXISTS"
        })
        return
    }

    const createdUser = await User.create({
        name,
        email,
        password,
        companyId: req.user.companyId
    });
    const company = await Company.findById(req.user.companyId)
    company.users.push(createdUser._id)
    await company.save()
    res.status(201).json({
        _id: createdUser._id,
        name: createdUser.name,
        email: createdUser.email,
        code: "USER_CREATED_SUCCESS"
    })
})

/**
 * POST /admin/location
 *
 * Creates location for the company of the admin that creates the location.
 * @argument name - string
 * @argument companyId - string
 */

const createLocation = expressAsyncHandler(async (req, res) => {
    const { name, companyId } = req.body;

    try {

        const adminUser = await req.user;
        if (!adminUser.admin) {
            return res.status(403).json({ message: "Only admins can create locations.", code: "ADMIN_REQUIRED" });
        }

        const company = await Company.findById(companyId);
        if (!company || company._id.toString() !== adminUser.companyId.toString()) {
            return res.status(404).json({ message: "Company not found or does not belong to your account.", code: "COMPANY_NOT_FOUND" });
        }

        const location = new Location({
            name,
            companyId,
            allowedUsers: [adminUser._id],
        });

        await location.save();

        company.locations.push(location._id);
        await company.save();

        res.status(201).json({ message: "Location created successfully.", location, code: "LOCATION_CREATED_SUCCESS" });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error.", error, code: "SERVER_ERROR" });
    }
})

export { createUser, createLocation }
