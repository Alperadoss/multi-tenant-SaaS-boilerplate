import mongoose from "mongoose";

const companySchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
        unique: true
    },
    companyOfficialName: {
        type: String,
        trim: true
    },
    companyAddress: {
        type: String,
        trim: true
    },
    companyPhoneNumber: {
        type: Number
    },
    companyEmailAddress: {
        type: String,
        trim: true
    },
    companyWebsite: {
        type: String,
        trim: true
    },
    companyLogo: {
        public_id: {
            type: String,
        },
        url: {
            type: String,
        }
    },
    users: {
        type: [mongoose.Schema.Types.ObjectId],
        ref: 'User'
    },
    accessedModules: {
        type: [String], // Module IDs enabled for this company (e.g., ["invoicing", "inventory"])
        required: true,
    },
    locations: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Location',
    }],
}, { timestamps: true });

// Check if models are already defined to prevent overwrite during hot reload
export const Company = mongoose.models.Company || mongoose.model('Company', companySchema);