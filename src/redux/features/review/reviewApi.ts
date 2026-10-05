import baseApi from "../../api/baseApi";


const reviewApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    reviewCreate: builder.mutation({
        query: (data) => {
          return {
            url: "/reviews",
            method: "POST",
            body: data,
          }
        }
      }),
    publicReviewGet: builder.query({
        query: () => ({
          url: "/reviews/public/testimonials",
          method: "GET",
        }),
      }),
     
  }),
});

export default reviewApi;