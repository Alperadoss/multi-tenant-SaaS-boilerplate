import { Location } from '../../models/locationModel.js';
import User from '../../models/userModel.js'
import expressAsyncHandler from 'express-async-handler';

/**
 * GET /admin/users
 *
 * Returns the users for the company given
 * @argument companyId - string (required)
 * @returns {Array} Array of user names, ids and allowed companies
 */

export const listUsers = expressAsyncHandler(async (req, res) => {
    const { limit, skip } = req.query
    const user = req.user
    const companyId = user.companyId
    try {
        const users = await User.find({ companyId }, {
            password: false // do not include passwords in the response
        }, {
            limit: Number(limit) ? limit : undefined,
            skip: Number(skip) ? skip : undefined,
        })
        return res.json({
            users,
            code: "USERS_FETCHED_SUCCESS"
        })
    } catch (error) {
        res.status(500).json({
            message: "An unexpected error happened. Please try again!",
            code: "SERVER_ERROR"
        })
    }

})

/**
 * GET /admin/locations
 *
 * Returns the locations for the company given
 * @argument companyId - string (required)
 * @returns {Array} Array of location names, ids and allowed users
 */

export const listLocations = expressAsyncHandler(async (req, res) => {
    const { companyId } = req.query

    if (!companyId) {
        return res.status(400).json({ message: "Company ID is required", code: "COMPANY_ID_REQUIRED" });
    }

    if (typeof companyId !== 'string') {
        return res.status(400).json({ message: "Company ID must be a string", code: "COMPANY_ID_INVALID" });
    }

    try {
        const response = await Location.find({ companyId }, { name: 1, _id: 1, allowedUsers: 1 })
        const locations = response.map(location => ({
            name: location.name,
            id: location._id,
            allowedUsers: location.allowedUsers
        }))
        return res.json({
            locations,
            code: "LOCATIONS_FETCHED_SUCCESS"
        })
    } catch (error) {
        res.status(500).json({
            message: "An unexpected error happened. Please try again!",
            code: "SERVER_ERROR"
        })
    }
})
