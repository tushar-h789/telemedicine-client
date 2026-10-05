import baseApi from "../../api/baseApi";

const makeScheduleComplete = baseApi.injectEndpoints({
    endpoints:(builder) => ({
        scheduleComplete:builder.mutation({
            query:(id) => {
                return {
                    url: `/coach-dashboard/appointment-make-complete/${id}`,
                     method: "PATCH",
                }
            }
        })
    })
})

export default makeScheduleComplete