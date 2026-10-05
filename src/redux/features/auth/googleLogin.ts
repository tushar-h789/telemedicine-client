import baseApi from "../../api/baseApi"

const googleLoginApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    googleSignIn: builder.mutation({
      query: (data) => {
        return {
          url: "/auth/google-login",
          method: "POST",
          body: data,
        }
      }
    })
  }),
});

export default googleLoginApi

