import expressAsyncHandler from "express-async-handler";
import { Location } from "../../models/locationModel.js";

/**
 * @description Returns the locations for the user given
 * @argument userId - string (required)
 * @returns {Array} Array of location names, ids and allowed users
 */
export const getLocations = expressAsyncHandler(async (req, res) => {
  const { userId } = req.query;

  if (!userId) {
    return res.status(400).json({ message: "User ID is required" });
  }

  if (typeof userId !== "string") {
    return res.status(400).json({ message: "User ID must be a string" });
  }

  const response = await Location.find(
    { allowedUsers: { $in: [userId] } },
    { name: 1, _id: 1, allowedUsers: 1 }
  );
  const locations = response.map((location) => ({
    name: location.name,
    id: location._id,
  }));

  return res.json({
    locations,
    code: "LOCATIONS_FETCHED_SUCCESS",
  });
});

/**
 * @description Get location by name
 * @route GET /api/locations/by-name
 * @access Private
 */
export const getLocationByName = expressAsyncHandler(async (req, res) => {
  const { name } = req.query;

  if (!name || name.trim() === "") {
    return res.status(400).json({ message: "Location name is required" });
  }

  try {
    const location = await Location.findOne({
      name: { $regex: new RegExp(`^${name}$`, "i") },
    });

    if (!location) {
      return res.status(404).json({ message: "Location not found" });
    }

    return res.json({
      _id: location._id,
      name: location.name,
      companyId: location.companyId,
    });
  } catch (error) {
    console.error("Error fetching location by name:", error);
    return res
      .status(500)
      .json({ message: "Server error while fetching location" });
  }
});
