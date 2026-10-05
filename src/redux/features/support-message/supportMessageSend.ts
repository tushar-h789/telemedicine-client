import baseApi from "@/src/redux/api/baseApi";

const supportMessageApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    sendSupportMessage: builder.mutation({
      query: (data) => {
        return {
          url: "/contact/create",
          method: "POST",
          body: data,
        }
      }
    })
  }),
});

export default supportMessageApi