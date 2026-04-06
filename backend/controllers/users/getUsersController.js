import expressAsyncHandler from "express-async-handler";
import User from "../../models/userModel.js";
import { Company } from "../../models/companyModel.js";
import { readToken } from "../../utils/readToken.js";
/**
 * @description Returns the users for the company given
 * @argument companyId - string (required)
 * @returns {Array} Array of user names, ids and allowed companies
 */

export const getUsers = expressAsyncHandler(async (req, res) => {
    const { companyId } = req.query

    // Validate companyId is provided and is a string
    if (!companyId) {
        return res.status(400).json({ message: "Company ID is required" });
    }

    if (typeof companyId !== 'string') {
        return res.status(400).json({ message: "Company ID must be a string" });
    }

    const response = await User.find({ companyId }, { name: 1, _id: 1, allowedCompanies: 1 })
    const users = response.map(user => ({
        name: user.name,
        id: user._id,
        allowedCompanies: user.allowedCompanies
    }))

    return res.json(users)
})

// @desc    Get user profile
// @route   GET /api/users/profile
// @access  Private
export const getUserProfile = expressAsyncHandler(async (req, res) => {
    const user = readToken(req);
    if (user.userId) {
        res.json({
            _id: user.userId,
            name: user.name,
            email: user.email,
        });
    } else {
        res.status(404);
        throw new Error("User not found");
    }
});

/**
 * @description Returns the user auth profile
 * @route GET /api/users/me
 * @access Private
 */

export const me = expressAsyncHandler(async (req, res) => {
    const user = readToken(req);
    if (!user) {
        return res.status(401).json({ message: "Unauthorized" });
    }
    const existingUser = await User.findById(user.userId);
    const company = await Company.findById(user.companyId);
    if (user.userId && existingUser) {
        res.json({
            userId: existingUser._id,
            name: existingUser.name,
            email: existingUser.email,
            admin: existingUser.admin,
            companyId: existingUser.companyId,
            accessedLocations: existingUser.accessedLocations,
            accessedModules: company.accessedModules || []
        });
    } else {
        res.status(404);
        throw new Error("User not found");
    }
});