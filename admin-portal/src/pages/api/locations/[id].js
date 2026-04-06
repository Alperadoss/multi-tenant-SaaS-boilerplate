import connectDB from "../../../lib/mongodb";
import mongoose from "mongoose";
import { Location } from "../../../models/locationModel";

export default async function handler(req, res) {
  await connectDB();

  const { id } = req.query;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: "Invalid location ID" });
  }

  if (req.method === "DELETE") {
    try {
      const LocationModel = mongoose.models.Location;
      const CompanyModel = mongoose.models.Company;

      if (!LocationModel || !CompanyModel) {
        return res.status(500).json({ message: "Required models not found" });
      }

      const location = await LocationModel.findById(id);
      if (!location) {
        return res.status(404).json({ message: "Location not found" });
      }

      const companyId = location.companyId;
      const deleteResult = await LocationModel.deleteOne({ _id: id });

      if (deleteResult.deletedCount !== 1) {
        return res.status(500).json({ message: "Failed to delete location" });
      }

      const locationObjectId = new mongoose.Types.ObjectId(id);
      const updateResult = await CompanyModel.updateOne(
        { _id: companyId },
        { $pull: { locations: locationObjectId } }
      );

      res.status(200).json({
        message: "Location deleted successfully",
        locationDeleted: true,
        companyUpdated: updateResult.modifiedCount > 0,
      });
    } catch (error) {
      console.error("Error deleting location:", error);
      res.status(500).json({ message: "Failed to delete location", error: error.message });
    }
  } else if (req.method === "PUT") {
    try {
      const { name, allowedUsers } = req.body;

      if (!name) {
        return res.status(400).json({ message: "Location name is required" });
      }

      const updatedLocation = await Location.findByIdAndUpdate(
        id,
        { name, allowedUsers: allowedUsers || [] },
        { new: true, runValidators: true }
      );

      if (!updatedLocation) {
        return res.status(404).json({ message: "Location not found" });
      }

      res.status(200).json(updatedLocation);
    } catch (error) {
      console.error("Error updating location:", error);
      res.status(500).json({ message: "Failed to update location", error: error.message });
    }
  } else {
    res.setHeader("Allow", ["DELETE", "PUT"]);
    res.status(405).json({ message: `Method ${req.method} not allowed` });
  }
}
