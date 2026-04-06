import connectDB from '../../../../lib/mongodb';
import User from '../../../../models/userModel';
import mongoose from 'mongoose';

export default async function handler(req, res) {
  const { companyId } = req.query;
  
  // Validate MongoDB ObjectId
  if (!mongoose.Types.ObjectId.isValid(companyId)) {
    return res.status(400).json({ message: 'Invalid company ID' });
  }

  await connectDB();

  // GET - Fetch users by company ID
  if (req.method === 'GET') {
    try {
      const users = await User.find({ companyId }).select('-password');
      res.status(200).json(users);
    } catch (error) {
      console.error('Error fetching users:', error);
      res.status(500).json({ message: 'Failed to fetch users' });
    }
  } else {
    res.setHeader('Allow', ['GET']);
    res.status(405).json({ message: `Method ${req.method} not allowed` });
  }
}