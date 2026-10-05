import baseApi from "../../api/baseApi";


const coachDashboarConsumerApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getCoachDashboardConsumer: builder.query({
        query: () => ({
          url: "/coach-dashboard/all-consumer-list",
          method: "GET",
        }),
      }),
  
  }),
});

export default coachDashboarConsumerApi;