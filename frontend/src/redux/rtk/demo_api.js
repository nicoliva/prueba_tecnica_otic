import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const demo_api = createApi({
  reducerPath: "demo_api",
  baseQuery: fetchBaseQuery({ baseUrl: "http://localhost:3000" }),
  endpoints: (build) => ({
    obtainCategory: build.query({
      query: () => ({ url: "/category", method: "GET" }),
      transformResponse: (response) => response?.data,
      providesTags: () => ["category"],
    }),
    createCategory: build.mutation({
      query: ({ body }) => ({ url: "/category", method: "POST", body }),
      invalidatesTags: () => ["category"],
    }),
    obtainProducts: build.query({
      query: () => ({ url: "/products", method: "GET" }),
      transformResponse: (response) => response?.data,
      providesTags: () => ["products"],
    }),
    createProducts: build.mutation({
      query: ({ body }) => ({ url: "/products", method: "POST", body }),
      invalidatesTags: () => ["products"],
    }),
    updateProducts: build.mutation({
      query: ({ id, body }) => ({ url: `/products/${id}`, method: "PUT", body }),
      invalidatesTags: () => ["products"],
    }),
    useDeleteProducts: build.mutation({
      query: ({ id }) => ({ url: `/products/${id}`, method: "DELETE" }),
      invalidatesTags: () => ["products"],
    }),
  }),
});

export const {
  useObtainCategoryQuery,
  useCreateCategoryMutation,
  useObtainProductsQuery,
  useCreateProductsMutation,
  useUpdateProductsMutation,
  useUseDeleteProductsMutation,
} = demo_api;
