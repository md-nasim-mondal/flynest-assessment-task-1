import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const baseApi = createApi({
  reducerPath: "baseApi",
  baseQuery: fetchBaseQuery({
    baseUrl: import.meta.env.VITE_PUBLIC_BASE_API_URL as string,
  }),
  tagTypes: ["Tasks"],
  endpoints: () => ({}),
});
