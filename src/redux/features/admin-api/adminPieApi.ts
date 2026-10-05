import baseApi from "../../api/baseApi";


const adminPieChart = baseApi.injectEndpoints({
   endpoints:(builder) => ({
      getPieChart:builder.query({
        query:() => ({
            url:"admin-dashboard/dashboard-pie-chart",
            method:"GET"
        })
      })
   })
})

export default adminPieChart;