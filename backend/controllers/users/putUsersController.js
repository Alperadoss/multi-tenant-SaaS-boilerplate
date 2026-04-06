import expressAsyncHandler from "express-async-handler";
import User from "../../models/userModel.js";
import { readToken } from "../../utils/readToken.js";


// @desc    Update user profile
// @route   PUT /api/users/profile
// @access  Private
export const updateUserProfile = expressAsyncHandler(async (req, res) => {
    const user = readToken(req);
    if (user.userId) {
        const updatedUser = await User.findById(user.userId);

        if (updatedUser) {
            updatedUser.name = req.body.name || updatedUser.name;
            updatedUser.email = req.body.email || updatedUser.email;

            if (req.body.password) {
                updatedUser.password = req.body.password;
            }

            await updatedUser.save();

            res.json({
                _id: updatedUser._id,
                name: updatedUser.name,
                email: updatedUser.email,
            });
        } else {
            res.status(404);
            throw new Error("User not found");
        }
    } else {
        res.status(404);
        throw new Error("User not found");
    }
});
