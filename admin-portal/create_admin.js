const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
require('dotenv').config();

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  admin: Boolean,
  companyId: mongoose.Schema.Types.ObjectId,
  accessedLocations: [mongoose.Schema.Types.ObjectId]
});

const companySchema = new mongoose.Schema({
  name: String
});

const User = mongoose.models.User || mongoose.model('User', userSchema);
const Company = mongoose.models.Company || mongoose.model('Company', companySchema);

async function createAdmin() {
  try {
    if (!process.env.MONGO_URI) {
      console.error('MONGO_URI is missing in .env');
      process.exit(1);
    }

    const adminEmail = process.env.ADMIN_EMAIL || 'admin@example.com';
    const adminPassword = process.env.ADMIN_PASSWORD || 'changeme123';
    const adminName = process.env.ADMIN_NAME || 'Admin';

    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    // Find a company to associate the user with
    const company = await Company.findOne();
    if (!company) {
      console.error('No company found to associate user with. Create a company first via the admin portal.');
      process.exit(1);
    }

    const password = await bcrypt.hash(adminPassword, 10);

    const user = await User.create({
      name: adminName,
      email: adminEmail,
      password: password,
      admin: true,
      companyId: company._id,
      accessedLocations: []
    });

    console.log('Admin user created:', { id: user._id, email: user.email, admin: user.admin });
    console.log('Make sure to change the default password after first login.');

  } catch (error) {
    console.error('Error:', error);
  } finally {
    await mongoose.disconnect();
  }
}

createAdmin();
