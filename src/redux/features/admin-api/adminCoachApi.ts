import baseApi from "../../api/baseApi";


const adminCoachApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    adminAllCoach: builder.query({
        query: () => ({
          url: "/admin-dashboard/all-coaches",
          method: "GET",
        }),
      }),
      coachApprove: builder.mutation({
      query: (id) => {
        return {
          url: `admin/user/${id}/approve`,
          method: "POST",
        }
      }
    }),
    coachReject:builder.mutation({
      query:(id) => ({
          url:`admin/user/${id}/rejected`,
          method:"POST"
      })
    })
  }),
});

export default adminCoachApi;