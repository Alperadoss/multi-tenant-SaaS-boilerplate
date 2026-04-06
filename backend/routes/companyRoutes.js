import express from "express";
import {
  createCompany,
  getCompanies,
  getCompanyById,
  updateCompany,
  deleteCompany,
} from "../controllers/company/companyController.js";
import { forceAdmin, protect } from "../middleware/authMiddleware.js";
import validateSchema from "../middleware/validateSchema.js";
import {
  createCompanySchema,
  updateCompanySchema,
  deleteCompanySchema,
} from "../schemas/companySchema.js";

const router = express.Router();

// Get company by ID - available to any authenticated user
router.get("/:id", protect, getCompanyById);

// Update company details - only available to admins
router.put(
  "/:id",
  protect,
  forceAdmin,
  validateSchema(updateCompanySchema),
  updateCompany
);

// Delete company - only available to admins with security code
router.delete(
  "/:id",
  protect,
  forceAdmin,
  validateSchema(deleteCompanySchema),
  deleteCompany
);

router.post("/", protect, validateSchema(createCompanySchema), createCompany);
router.get("/", protect, getCompanies);

export default router;
