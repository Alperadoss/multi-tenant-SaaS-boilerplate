import connectDB from "../../../lib/mongodb";
import mongoose from "mongoose";
import { Location } from "../../../models/locationModel";
import { Company } from "../../../models/companyModel";

export default async function handler(req, res) {
  await connectDB();

  if (req.method === "POST") {
    try {
      const { name, companyId, allowedUsers } = req.body;

      if (!name || !companyId) {
        return res.status(400).json({ message: "Name and company ID are required" });
      }

      if (!mongoose.Types.ObjectId.isValid(companyId)) {
        return res.status(400).json({ message: "Invalid company ID" });
      }

      const company = await Company.findById(companyId);
      if (!company) {
        return res.status(404).json({ message: "Company not found" });
      }

      const locationIds = await Company.findById(companyId).select("locations");
      const existingLocations = await Location.find({ _id: { $in: locationIds.locations } }).select("name");
      const locationExists = existingLocations.some((loc) => loc.name === name);

      if (locationExists) {
        return res.status(400).json({ message: "Location with this name already exists" });
      }

      const location = new Location({ name, companyId, allowedUsers });
      await location.save();

      company.locations.push(location._id);
      await company.save();

      res.status(201).json(location);
    } catch (error) {
      console.error("Error creating location:", error);
      res.status(500).json({ message: "Failed to create location", error: error.message });
    }
  } else {
    res.setHeader("Allow", ["POST"]);
    res.status(405).json({ message: `Method ${req.method} not allowed` });
  }
}
