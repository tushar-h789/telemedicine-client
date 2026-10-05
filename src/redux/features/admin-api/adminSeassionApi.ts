import baseApi from "../../api/baseApi";


const adminSessionApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    allSession: builder.query({
        query: () => ({
          url: "/admin-dashboard/all-appointment",
          method: "GET",
        }),
      }),
  }),
});

export default adminSessionApi;