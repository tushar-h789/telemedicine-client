import baseApi from "../../api/baseApi";


const coachHeaderInfo = baseApi.injectEndpoints({
    endpoints:(builder) => ({
        getCoachHeaderInfo:builder.query({
            query:() => ({
                url: "/coach-dashboard/main-dashboard-data",
                method: "GET"
            })
        })
    })
})

export default coachHeaderInfo