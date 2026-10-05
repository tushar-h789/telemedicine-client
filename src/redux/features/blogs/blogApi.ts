import baseApi from "../../api/baseApi";


const blogApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    blogCreate: builder.mutation({
      query: (data) => {
        return {
          url: "/blog/create",
          method: "POST",
          body: data,
        }
      }
    }),
    blogGet: builder.query({
        query: () => ({
          url: "/blog/get-all-blogs",
          method: "GET",
        }),
      }),
    singleBlogGet: builder.query({
        query: (id) => ({
          url: `/blog/single-blog/${id}`,
          method: "GET",
        }),
      }),
    singlecoachBlogGet: builder.query({
        query: (id) => ({
          url: `/blog/singe-coach-blogs/${id}`,
          method: "GET",
        }),
      }),
   }),
});

export default blogApi;
