import express from 'express';
import { protect } from '../middleware/authMiddleware.js';
import validateSchema from '../middleware/validateSchema.js';
import { forgotPasswordSchema, resetPasswordSchema } from '../schemas/userSchema.js';
import { authUser, forgotPassword, logoutUser, registerUser, resetPassword } from '../controllers/users/postUsersController.js';
import { getUserProfile, getUsers, me } from '../controllers/users/getUsersController.js';
import { updateUserProfile } from '../controllers/users/putUsersController.js';

const router = express.Router();

router.get('/', getUsers);
router.post('/', registerUser);
router.get('/me', me);
router.post('/auth', authUser);
router.post('/logout', logoutUser);
router
  .route('/profile')
  .get(protect, getUserProfile)
  .put(protect, updateUserProfile);
router.post('/forgot-password', validateSchema(forgotPasswordSchema), forgotPassword)
router.post('/reset-password/:token', validateSchema(resetPasswordSchema), resetPassword)

export default router;
