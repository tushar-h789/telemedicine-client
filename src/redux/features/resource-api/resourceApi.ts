import baseApi from "../../api/baseApi";


const resourceFileApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getResourceFile: builder.query({
        query: () => ({
          url: "/recordings/my-recordings",
          method: "GET",
        }),
      }),
  }),
});

export default resourceFileApi;