import express from 'express';
import { listUsers, listLocations } from '../controllers/admin/getAdminController.js';
import { createLocation, createUser } from '../controllers/admin/createAdminController.js';
import validateSchema from '../middleware/validateSchema.js';
import { createUserSchema } from '../schemas/userSchema.js';
import { deleteLocation, deleteUser, removeLocationsFromUsers } from '../controllers/admin/deleteAdminController.js';
import { assignLocationsToUsersSchema, createLocationSchema, deleteUserSchema, removeLocationsFromUsersSchema } from '../schemas/adminSchema.js';
import { assignLocationsToUsers } from '../controllers/admin/updateAdminController.js';

const router = express.Router();

router.get('/users', listUsers)

router.get('/locations', listLocations)

router.post('/user', validateSchema(createUserSchema), createUser)

router.delete('/user', validateSchema(deleteUserSchema), deleteUser)

router.post('/location', validateSchema(createLocationSchema), createLocation)

router.delete('/location/:locationId', deleteLocation)

router.put('/assign-locations-to-users', validateSchema(assignLocationsToUsersSchema), assignLocationsToUsers)

router.delete('/remove-locations-from-users', validateSchema(removeLocationsFromUsersSchema), removeLocationsFromUsers)
export default router
