import baseApi from "../../api/baseApi";


const adminClientApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    adminAllClient: builder.query({
        query: () => ({
          url: "/admin-dashboard/all-clients",
          method: "GET",
        }),
      }),
  }),
});

export default adminClientApi;