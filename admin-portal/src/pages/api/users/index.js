import connectDB from '../../../lib/mongodb';
import User from '../../../models/userModel';
import { Company } from '../../../models/companyModel';
import mongoose from 'mongoose';

export default async function handler(req, res) {
  await connectDB();

  // POST - Create a new user
  if (req.method === 'POST') {
    try {
      const { name, email, password, admin, companyId } = req.body;

      // Validate required fields
      if (!name || !email || !password || !companyId) {
        return res.status(400).json({ message: 'Name, email, password, and company ID are required' });
      }

      // Validate MongoDB ObjectId
      if (!mongoose.Types.ObjectId.isValid(companyId)) {
        return res.status(400).json({ message: 'Invalid company ID' });
      }

      // Check if user with email already exists
      const userExists = await User.findOne({ email });
      if (userExists) {
        return res.status(400).json({ message: 'User with this email already exists' });
      }

      // Check if company exists
      const company = await Company.findById(companyId);
      if (!company) {
        return res.status(404).json({ message: 'Company not found' });
      }

      // Create user
      const user = await User.create({
        name,
        email,
        password,
        admin: admin || false,
        companyId,
        accessedLocations: [],
      });

      // Add user to company's users array
      company.users.push(user._id);
      await company.save();

      // Return user data without password
      res.status(201).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        admin: user.admin,
        companyId: user.companyId,
        createdAt: user.createdAt,
      });
    } catch (error) {
      console.error('Error creating user:', error);
      res.status(500).json({ message: 'Failed to create user' });
    }
  } else {
    res.setHeader('Allow', ['POST']);
    res.status(405).json({ message: `Method ${req.method} not allowed` });
  }
}