import expressAsyncHandler from "express-async-handler";
import { Company } from "../../models/companyModel.js";
import asyncHandler from "express-async-handler";

// @desc    Create a new company
// @route   POST /api/companies
// @access  Private/Admin
export const createCompany = asyncHandler(async (req, res) => {
  const {
    name,
    companyOfficialName,
    companyAddress,
    companyPhoneNumber,
    companyEmailAddress,
    companyIntroductionInfo,
    companyWebsite,
    accessedModules,
  } = req.body;

  const company = await Company.create({
    name,
    companyOfficialName,
    companyAddress,
    companyPhoneNumber,
    companyEmailAddress,
    companyIntroductionInfo,
    companyWebsite,
    accessedModules,
  });

  if (company) {
    res.status(201).json(company);
  } else {
    res.status(400);
    throw new Error("Invalid company data");
  }
});

// @desc    Get all companies
// @route   GET /api/companies
// @access  Private/Admin
export const getCompanies = asyncHandler(async (req, res) => {
  const companies = await Company.find({});
  res.json(companies);
});

// Get company details by ID
export const getCompanyById = async (req, res) => {
  try {
    const company = await Company.findById(req.params.id);

    if (!company) {
      return res.status(404).json({ message: "Company not found" });
    }

    res.status(200).json(company);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update company details
export const updateCompany = async (req, res) => {
  try {
    const {
      companyOfficialName,
      companyAddress,
      companyPhoneNumber,
      companyEmailAddress,
      companyIntroductionInfo,
      companyWebsite,
      companyLogo,
    } = req.body;

    // Find the company
    const company = await Company.findById(req.params.id);

    if (!company) {
      return res.status(404).json({ message: "Company not found" });
    }

    // Update company details
    if (companyOfficialName) company.companyOfficialName = companyOfficialName;
    if (companyAddress) company.companyAddress = companyAddress;
    if (companyPhoneNumber) company.companyPhoneNumber = companyPhoneNumber;
    if (companyEmailAddress) company.companyEmailAddress = companyEmailAddress;
    if (companyIntroductionInfo !== undefined)
      company.companyIntroductionInfo = companyIntroductionInfo;
    if (companyWebsite) company.companyWebsite = companyWebsite;

    // Update company logo if provided
    if (companyLogo && (companyLogo.public_id || companyLogo.url)) {
      company.companyLogo = companyLogo;
    }

    // Save the updated company
    const updatedCompany = await company.save();

    res.status(200).json({
      message: "Company details updated successfully",
      company: updatedCompany,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete a company
// @route   DELETE /api/companies/:id
// @access  Private/Admin (requires security code)
export const deleteCompany = asyncHandler(async (req, res) => {
  const { securityCode } = req.body;
  const companyId = req.params.id;

  // Verify security code
  if (securityCode !== process.env.DELETE_COMPANY_CODE) {
    res.status(403);
    throw new Error("Invalid security code");
  }

  // Find the company
  const company = await Company.findById(companyId);

  if (!company) {
    res.status(404);
    throw new Error("Company not found");
  }

  // Delete the company
  await Company.findByIdAndDelete(companyId);

  res.status(200).json({
    message: "Company deleted successfully",
    deletedCompanyId: companyId,
    deletedCompanyName: company.name,
  });
});
