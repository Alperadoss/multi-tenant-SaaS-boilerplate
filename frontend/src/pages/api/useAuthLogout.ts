import { useMutation, UseMutationOptions } from "@tanstack/react-query";
import api from "@/utils/axios/api";

// Define proper interfaces
interface LogoutResponse {
  message: string;
}

// Empty interface for the logout request (no parameters needed)
interface LogoutRequest { }

export const useAuthLogout = (
  options?: UseMutationOptions<LogoutResponse, Error, LogoutRequest, unknown>
) => {
  return useMutation<LogoutResponse, Error, LogoutRequest, unknown>({
    mutationFn: async () => {
      const response = await api.post("/users/logout");
      return response.data;
    },
    ...options,
  });
};