import { useMutation, UseMutationOptions } from "@tanstack/react-query";
import { AxiosError } from "axios";
import api from "@/utils/axios/api";

interface AuthLoginApiArgs {
  email: string;
  password: string;
}
interface AuthLoginApiResponse {
  userId: string;
  admin: boolean;
  companyId: string;
  name: string;
  email: string;
  accessedLocations: string[];
}

export const useAuthLogin = (
  options?: UseMutationOptions<
    AuthLoginApiResponse,
    AxiosError,
    AuthLoginApiArgs,
    unknown
  >
) => {
  return useMutation<AuthLoginApiResponse, AxiosError, AuthLoginApiArgs, unknown>({
    mutationFn: async (args: AuthLoginApiArgs) => {
      const response = await api.post("/users/auth", args);
      return response.data;
    },
    ...options,
  });
};
//change to trigger build on netlify. delete later