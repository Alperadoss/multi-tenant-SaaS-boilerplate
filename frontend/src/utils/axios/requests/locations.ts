import api from "../api";

export type LocationResponse = {
  id: string;
  name: string;
  allowedUsers: string[];
};

export type LocationsResponse = {
  locations: LocationResponse[];
  code: string;
};

export const getLocations = async (userId: string) => {
  const params = new URLSearchParams();
  params.set("userId", userId);
  const response = await api.get("/locations", { params });
  return response.data as LocationsResponse;
};

// Delete a location
export const deleteLocation = async (locationId: string) => {
  const response = await api.delete(`/admin/location/${locationId}`);
  return response.data;
};

// Create a location
export const createLocation = async (data: {
  name: string;
  companyId: string;
}) => {
  const response = await api.post("/admin/location", data);
  return response.data;
};
