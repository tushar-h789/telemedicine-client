
import baseApi from "../../api/baseApi";


const adminFinancialApi = baseApi.injectEndpoints({
    endpoints:(builder) => ({
        getAdminPlatFormInfo:builder.query({
            query:() => ({
                url: "/admin-dashboard/financial-management",
                method: "GET"
            })
        }),
        getFinancialChart:builder.query({
            query:() => ({
                url:"admin-dashboard/financial-chart",
                method: "GET"
            })
        })
    })
})

export default adminFinancialApi