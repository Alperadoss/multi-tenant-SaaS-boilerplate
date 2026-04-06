import { useMutation, UseMutationOptions } from "@tanstack/react-query";
import { AxiosError, AxiosResponse } from "axios";
import api from "@/utils/axios/api";

interface ForgotPasswordApiArgs {
  email: string;
}


export type ForgotPasswordApiResponse = {
  message: string;
  code?: string;
};


export const useForgotPassword = (
  options?: UseMutationOptions<
    ForgotPasswordApiResponse,
    AxiosError<ForgotPasswordApiResponse>,
    ForgotPasswordApiArgs,
    unknown
  >
) => {
  return useMutation<ForgotPasswordApiResponse, AxiosError<ForgotPasswordApiResponse>, ForgotPasswordApiArgs, unknown>({
    mutationFn: async (args: ForgotPasswordApiArgs) => {
      const response = await api.post<any, AxiosResponse<ForgotPasswordApiResponse>>("/users/forgot-password", args);
      return response.data;
    },
    ...options,
  });
};
