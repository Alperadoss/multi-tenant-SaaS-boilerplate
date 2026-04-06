import api from "../api";

export type User = {
  _id: string;
  name: string;
  email: string;
  companyId: string;
  admin: boolean;
  accessedLocations: string[];
};

export type UsersResponse = {
  users: User[];
  code: string;
};

export type CreateUserRequest = {
  name: string;
  email: string;
  password: string;
};

export type CreateUserResponse = {
  _id: string;
  name: string;
  email: string;
  code: string;
};

export type DeleteUserRequest = {
  id: string;
};

export type DeleteUserResponse = {
  message: string;
  code: string;
};

export type AssignLocationsToUsersRequest = {
  userIds: string[];
  locationIds: string[];
};

export type AssignLocationsToUsersResponse = {
  message: string;
  users: User[];
  locations: {
    _id: string;
    name: string;
    companyId: string;
    allowedUsers: string[];
  }[];
  code: string;
};

export type RemoveLocationsFromUsersRequest = {
  userIds: string[];
  locationIds: string[];
};

export type RemoveLocationsFromUsersResponse = {
  message: string;
  users: User[];
  locations: {
    _id: string;
    name: string;
    companyId: string;
    allowedUsers: string[];
  }[];
  code: string;
};

export type LocationsResponse = {
  locations: {
    id: string;
    name: string;
    allowedUsers: string[];
  }[];
  code: string;
};

// Get all users (admin only)
export const getUsers = async (limit?: number, skip?: number) => {
  const params = new URLSearchParams();
  if (limit) params.set("limit", limit.toString());
  if (skip) params.set("skip", skip.toString());

  const response = await api.get("/admin/users", { params });
  return response.data as UsersResponse;
};

// Create a new user (admin only)
export const createUser = async (userData: CreateUserRequest) => {
  const response = await api.post("/admin/user", userData);
  return response.data as CreateUserResponse;
};

// Delete a user (admin only)
export const deleteUser = async (userId: string) => {
  const response = await api.delete("/admin/user", {
    data: { id: userId },
  });
  return response.data as DeleteUserResponse;
};

// Assign locations to users (admin only)
export const assignLocationsToUsers = async (
  request: AssignLocationsToUsersRequest
) => {
  const response = await api.put("/admin/assign-locations-to-users", request);
  return response.data as AssignLocationsToUsersResponse;
};

// Remove locations from users (admin only)
export const removeLocationsFromUsers = async (
  request: RemoveLocationsFromUsersRequest
) => {
  const response = await api.delete("/admin/remove-locations-from-users", {
    data: request,
  });
  return response.data as RemoveLocationsFromUsersResponse;
};

export const getLocations = async (companyId: string) => {
  const params = new URLSearchParams();
  params.set("companyId", companyId);
  const response = await api.get("/admin/locations", { params });
  return response.data as LocationsResponse;
};
