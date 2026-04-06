import z, { string } from "zod"
const deleteUserSchema = z.object({
    id: string()
})

const createLocationSchema = z.object({
    name: string(),
    companyId: string()
})

const assignLocationSchema = z.object({
    userIds: z.array(z.string()),
    locationId: z.string()
})

const assignLocationsToUsersSchema = z.object({
    userIds: z.array(z.string()),
    locationIds: z.array(z.string())
})

const removeLocationSchema = z.object({
    userIds: z.array(z.string()),
    locationId: z.string()
})

const removeLocationsFromUsersSchema = z.object({
    userIds: z.array(z.string()),
    locationIds: z.array(z.string())
})
export { deleteUserSchema, createLocationSchema, assignLocationSchema, assignLocationsToUsersSchema, removeLocationSchema, removeLocationsFromUsersSchema }
