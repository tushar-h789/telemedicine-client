import baseApi from "../../api/baseApi";


const coachAllTransection = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    coachTransection: builder.query({
        query: () => ({
          url: "/coach-dashboard/allTransactions",
          method: "GET",
        }),
      }),
  
  }),
});

export default coachAllTransection;