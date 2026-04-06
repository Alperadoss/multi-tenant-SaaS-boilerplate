import { useMutation, UseMutationOptions } from "@tanstack/react-query";
import { AxiosError, AxiosResponse } from "axios";
import api from "@/utils/axios/api";

interface ResetPasswordApiArgs {
  newPassword: string;
  token: string;
}

interface ResetPasswordApiResponse {
  message: string;
  code?: string;
}

export const useResetPassword = (
  options?: UseMutationOptions<
    ResetPasswordApiResponse,
    AxiosError<ResetPasswordApiResponse>,
    ResetPasswordApiArgs,
    unknown
  >
) => {
  return useMutation<ResetPasswordApiResponse, AxiosError<ResetPasswordApiResponse>, ResetPasswordApiArgs, unknown>({
    mutationFn: async (args: ResetPasswordApiArgs) => {
      const { token, newPassword } = args;
      const response = await api.post<any, AxiosResponse<any, ResetPasswordApiResponse>>(`/users/reset-password/${token}`, { newPassword });
      return response.data as ResetPasswordApiResponse;
    },
    ...options,
  });
};
