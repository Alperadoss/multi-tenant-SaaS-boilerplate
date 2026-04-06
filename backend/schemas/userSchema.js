import z from "zod"
const createUserSchema = z.object({
    name: z.string().min(1, "Name is required"),
    email: z.string().email("Invalid email address"),
    password: z.string().min(8, "Password must be at least 8 characters long"),
});

const forgotPasswordSchema = z.object({
    email: z.string().email("Invalid email address"),
})

const resetPasswordSchema = z.object({
    newPassword: z.string().min(8)
})

export { createUserSchema, forgotPasswordSchema, resetPasswordSchema }