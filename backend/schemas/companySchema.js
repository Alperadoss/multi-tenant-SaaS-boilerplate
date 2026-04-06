import { z } from "zod";

// Schema for creating a new company
export const createCompanySchema = z.object({
  name: z.string().trim().min(1, "Company name is required"),
  companyOfficialName: z.string().trim().optional(),
  companyAddress: z.string().trim().optional(),
  companyPhoneNumber: z.number().optional(),
  companyEmailAddress: z
    .string()
    .email("Please provide a valid email address")
    .trim()
    .optional()
    .or(z.literal("")),
  companyIntroductionInfo: z
    .string()
    .trim()
    .max(2000, "Company introduction info cannot exceed 2000 characters")
    .optional(),
  companyWebsite: z
    .string()
    .url("Please provide a valid website URL")
    .trim()
    .optional()
    .or(z.literal("")),
  accessedModules: z
    .array(z.string().min(1, "Module ID cannot be empty"))
    .min(1, "At least one module is required"),
});

// Schema for updating a company
export const updateCompanySchema = z
  .object({
    companyOfficialName: z.string().trim().optional(),
    companyAddress: z.string().trim().optional(),
    companyPhoneNumber: z.number().optional(),
    companyEmailAddress: z
      .string()
      .email("Please provide a valid email address")
      .trim()
      .optional()
      .or(z.literal("")),
    companyIntroductionInfo: z
      .string()
      .trim()
      .max(2000, "Company introduction info cannot exceed 2000 characters")
      .optional(),
    companyWebsite: z
      .string()
      .url("Please provide a valid website URL")
      .trim()
      .optional()
      .or(z.literal("")),
    companyLogo: z
      .object({
        public_id: z.string().optional(),
        url: z.string().url().optional(),
      })
      .optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field must be provided for update",
  });

// Schema for deleting a company
export const deleteCompanySchema = z.object({
  securityCode: z.string().min(1, "Security code is required"),
});
