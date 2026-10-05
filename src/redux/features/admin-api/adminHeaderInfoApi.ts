import baseApi from "../../api/baseApi";


const adminHeaderInfoApi = baseApi.injectEndpoints({
   endpoints:(builder) => ({
      getAdminHeader:builder.query({
        query:() => ({
            url:"admin-dashboard/dashboard-data",
            method:"GET"
        })
      })
   })
})

export default adminHeaderInfoApi;