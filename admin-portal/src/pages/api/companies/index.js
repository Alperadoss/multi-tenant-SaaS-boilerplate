import connectDB from "../../../lib/mongodb";
import { Company } from "../../../models/companyModel";

export default async function handler(req, res) {
  await connectDB();

  // GET - Fetch all companies
  if (req.method === "GET") {
    try {
      const companies = await Company.find({}).sort({ createdAt: -1 });
      res.status(200).json(companies);
    } catch (error) {
      console.error("Error fetching companies:", error);
      res.status(500).json({ message: "Failed to fetch companies" });
    }
  }
  // POST - Create a new company
  else if (req.method === "POST") {
    try {
      const {
        name,
        companyOfficialName,
        companyAddress,
        companyPhoneNumber,
        companyEmailAddress,
        companyWebsite,
        accessedModules,
      } = req.body;

      // Validate required fields
      if (!name || !accessedModules || accessedModules.length === 0) {
        return res.status(400).json({
          message: "Company name and at least one module are required",
        });
      }

      const company = await Company.create({
        name,
        companyOfficialName,
        companyAddress,
        companyPhoneNumber,
        companyEmailAddress,
        companyWebsite,
        accessedModules,
      });

      res.status(201).json(company);
    } catch (error) {
      console.error("Error creating company:", error);
      // Check for duplicate key error (company name is unique)
      if (error.code === 11000) {
        return res
          .status(400)
          .json({ message: "A company with this name already exists" });
      }
      res.status(500).json({ message: "Failed to create company" });
    }
  } else {
    res.setHeader("Allow", ["GET", "POST"]);
    res.status(405).json({ message: `Method ${req.method} not allowed` });
  }
}
