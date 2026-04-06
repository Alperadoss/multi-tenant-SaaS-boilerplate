import { ZodError } from "zod";

const validateSchema = (schema) => (req, res, next) => {
  try {
    schema.parse(req.body);
    next();
  } catch (error) {
    if (error instanceof ZodError) {
      return res.status(400).json({
        errors: error.errors.map((err) => ({
          path: err.path,
          message: err.message,
        })),
        code: "VALIDATION_ERROR",
      });
    }
    next(error);
  }
};

export default validateSchema;
