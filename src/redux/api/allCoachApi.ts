import baseApi from "./baseApi";

const allCoachApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getAllFilteredCoaches: build.query({
      query: (filterData) => ({
        url: "/information/all-filter-coach",
        method: "GET",
        params: filterData,
      }),
      providesTags: ["coaches"],
    }),

    getOneCoach: build.query({
      query: (id) => ({
        url: `/information/one-coach-details/${id}`,
        method: "GET",
      }),
      providesTags: ["coaches"],
    }),
    
    getCoachDetails: build.query({
      query: (id) => ({
        url: `/service/my-services/${id}`,
        method: "GET",
      }),
      providesTags: ["coaches"],
    }),
    
    getHireCoachDetails: build.query({
      query: (id) => ({
        url: `/service/${id}`,
        method: "GET",
      }),
      providesTags: ["coaches"],
    }),
  }),
});

export const { 
  useGetAllFilteredCoachesQuery,
  useGetOneCoachQuery,
  useGetCoachDetailsQuery,
  useGetHireCoachDetailsQuery
} = allCoachApi;
export default allCoachApi;
