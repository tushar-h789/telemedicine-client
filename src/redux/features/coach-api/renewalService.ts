import baseApi from "../../api/baseApi";

const renewalService = baseApi.injectEndpoints({
    endpoints:(builder) => ({
        renewService:builder.query({
            query:(serviceId) => ({
                url:"service/service-update",
                method:"PATCH",
                params:{
                    serviceId:serviceId
                }
            })
        })
    })
})

export default renewalService;