import baseApi from "../../api/baseApi";


const calenderApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    coachCalenderGet: builder.query({
        query: () => ({
          url: "/coach-dashboard/find-one-coach-appointment-calendar",
          method: "GET",
        }),
      }),
    userCalenderGet: builder.query({
        query: () => ({
          url: "/user-dashboard/find-one-user-appointment-calendar",
          method: "GET",
        }),
      }),

  }),
});

export default calenderApi;
