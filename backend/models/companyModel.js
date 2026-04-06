import mongoose from "mongoose";

const companySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      unique: true,
    },
    companyOfficialName: {
      type: String,
      trim: true,
    },
    companyAddress: {
      type: String,
      trim: true,
    },
    companyPhoneNumber: {
      type: Number,
    },
    companyEmailAddress: {
      type: String,
      trim: true,
    },
    companyIntroductionInfo: {
      type: String,
      trim: true,
      maxlength: [
        2000,
        "Company introduction info cannot exceed 2000 characters",
      ],
    },
    companyWebsite: {
      type: String,
      trim: true,
    },
    companyLogo: {
      public_id: {
        type: String,
      },
      url: {
        type: String,
      },
    },
    users: {
      type: [mongoose.Schema.Types.ObjectId],
      ref: "User",
    },
    accessedModules: {
      type: [String], // Module IDs enabled for this company (e.g., ["invoicing", "inventory"])
      required: true,
    },
    locations: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Location",
      },
    ],
  },
  { timestamps: true }
);

const Company = mongoose.model("Company", companySchema);

export { Company };
