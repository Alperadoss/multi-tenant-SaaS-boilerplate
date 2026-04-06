import connectDB from "../../../../lib/mongodb";
import mongoose from "mongoose";
import { Location } from "../../../../models/locationModel";

export default async function handler(req, res) {
  await connectDB();

  const { companyId } = req.query;

  if (!mongoose.Types.ObjectId.isValid(companyId)) {
    return res.status(400).json({ message: "Invalid company ID" });
  }

  if (req.method === "GET") {
    try {
      const locations = await Location.find({ companyId });
      res.status(200).json(locations);
    } catch (error) {
      console.error("Error fetching locations:", error);
      res.status(500).json({ message: "Failed to fetch locations", error: error.message });
    }
  } else {
    res.setHeader("Allow", ["GET"]);
    res.status(405).json({ message: `Method ${req.method} not allowed` });
  }
}
