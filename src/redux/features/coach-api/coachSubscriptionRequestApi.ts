import baseApi from "../../api/baseApi";


const coachSubscriptionRequestApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    subscriptionRequest: builder.query({
        query: () => ({
          url: "/coach-dashboard/find-one-coach-all-appointment-subscription",
          method: "GET",
        }),
      }),
      submitUserApproved: builder.mutation({
        query: (id) => {
          return {
            url: `coach-dashboard/confirm-subscription/${id}`,
            method: "PATCH",
            responseHandler: "text",
             // Replace with the actual body content or an appropriate object
          }
        },
        transformResponse: (response) => {
          return { success: response };
        },
      })
  }),
});

export default coachSubscriptionRequestApi;