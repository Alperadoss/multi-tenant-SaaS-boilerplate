import { getLocations, getLocationByName } from "../controllers/locations/getLocationsController.js";
import express from 'express';

const router = express.Router();

router.get("/", getLocations)
router.get("/by-name", getLocationByName)

export default router
