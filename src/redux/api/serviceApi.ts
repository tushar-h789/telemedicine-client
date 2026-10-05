import baseApi from "./baseApi";


const serviceApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getAllCoachServices: build.query({
      query: () => ({
        url: "/service/all-coaches-services",
        method: "GET",
      }),
      providesTags: ["coaches"],
    }),
  }),
});

const individualServiceApi = baseApi.injectEndpoints({
  endpoints: (build)=>({
    getIndividualService:build.query({
      query:(id:string)=>({
        url:`/service//api/service/my-services/${id}`,
        method: "GET",
      }),
      providesTags: ["coaches"],
    })
  })

})

export const { useGetAllCoachServicesQuery } = serviceApi;
export const { useGetIndividualServiceQuery } = individualServiceApi;