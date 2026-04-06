const mongoose = require('mongoose');
require('dotenv').config();

// Define User schema (simplified)
const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  admin: Boolean
});

const User = mongoose.models.User || mongoose.model('User', userSchema);

async function checkUser() {
  try {
    if (!process.env.MONGO_URI) {
      console.error('MONGO_URI is missing in .env');
      process.exit(1);
    }

    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    const users = await User.find({});
    console.log('All users:', users.map(u => ({ id: u._id, email: u.email, admin: u.admin })));

  } catch (error) {
    console.error('Error:', error);
  } finally {
    await mongoose.disconnect();
  }
}

checkUser();
