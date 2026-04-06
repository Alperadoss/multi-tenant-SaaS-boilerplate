import connectDB from '../../../lib/mongodb';
import User from '../../../models/userModel';
import { Company } from '../../../models/companyModel';
import mongoose from 'mongoose';

export default async function handler(req, res) {
  const { id } = req.query;
  
  // Validate MongoDB ObjectId
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: 'Invalid user ID' });
  }

  await connectDB();

  // GET - Fetch user by ID
  if (req.method === 'GET') {
    try {
      const user = await User.findById(id).select('-password');
      
      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }
      
      res.status(200).json(user);
    } catch (error) {
      console.error('Error fetching user:', error);
      res.status(500).json({ message: 'Failed to fetch user' });
    }
  } 
  // DELETE - Delete user
  else if (req.method === 'DELETE') {
    try {
      // Find user first to get the company ID
      const user = await User.findById(id);
      
      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }
      
      // Get the company ID to update its users array
      const companyId = user.companyId;
      
      // Delete the user
      await User.findByIdAndDelete(id);
      
      // Update company to remove user from the users array
      await Company.findByIdAndUpdate(
        companyId,
        { $pull: { users: id } },
        { new: true }
      );
      
      res.status(200).json({ message: 'User deleted successfully' });
    } catch (error) {
      console.error('Error deleting user:', error);
      res.status(500).json({ message: 'Failed to delete user' });
    }
  } else {
    res.setHeader('Allow', ['GET', 'DELETE']);
    res.status(405).json({ message: `Method ${req.method} not allowed` });
  }
}