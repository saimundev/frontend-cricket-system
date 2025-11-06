import {
  SuccessResponse,
  WithPaginationResponse,
} from "@/interface/global.interface";
import api from "@/lib/client";
import { useQuery, type UseQueryOptions } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { toast } from "sonner";

interface useAppQueryWithPaginationOptions<TData, TError>
  extends Omit<
    UseQueryOptions<WithPaginationResponse<TData>, AxiosError<TError>>,
    "queryKey" | "queryFn"
  > {
  queryKey: (string | unknown)[];
  url: string;
  enabled?: boolean;
  params?: Record<string, any>;
}

export function useAppQueryWithPagination<TData, TError = { message?: string }>(
  options: useAppQueryWithPaginationOptions<TData, TError>
) {
  const { queryKey, url, enabled = true, params, ...restOptions } = options;

  return useQuery<WithPaginationResponse<TData>, AxiosError<TError>>({
    queryKey: [...queryKey, params],
    queryFn: async () => {
      try {
        const res = await api.get<WithPaginationResponse<TData>>(url, {
          params,
        });
        return res.data;
      } catch (error) {
        const err = error as AxiosError<{ message?: string }>;
        console.log("error logs =====>", err);
        // toast.error(err?.response?.data?.message || "Failed to fetch data");
        throw error;
      }
    },
    enabled,
    ...restOptions,
  });
}
