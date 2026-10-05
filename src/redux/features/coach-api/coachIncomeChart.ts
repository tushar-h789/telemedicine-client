import baseApi from "../../api/baseApi";

const coachIncomeChart = baseApi.injectEndpoints({
    endpoints:(builder) => ({
        getCoachIncomeChart:builder.query({
            query:(range) => ({
                url:"coach-dashboard/income-chart-data",
                method:"GET",
                params:{
                    range:range
                }
            })
        })
    })
})

export default coachIncomeChart;