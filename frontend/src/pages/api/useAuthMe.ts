import { useQuery, UseQueryOptions } from "@tanstack/react-query";
import api from "@/utils/axios/api";
import { updateSession } from "@/session.state";

export interface AuthMeResponse {
  _id: string;
  name: string;
  email: string;
  companyId: string;
  accessedLocations?: string[];
}

export const useAuthMe = (
  options?: UseQueryOptions<AuthMeResponse, Error>
) => {
  return useQuery<AuthMeResponse, Error>({
    queryKey: ["auth-me"],
    queryFn: async () => {
      try {
        const response = await api.get("/users/me");
        // Update the session state with the user data
        updateSession(response.data);
        return response.data;
      } catch (error) {
        // Let the error propagate to be handled by the query's error handler
        throw error;
      }
    },
    retry: false,
    ...options,
  });
};
