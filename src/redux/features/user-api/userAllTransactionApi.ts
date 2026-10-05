import baseApi from "../../api/baseApi";


const userAllTransactionApi = baseApi.injectEndpoints({
    endpoints:(builder) => ({
        getUserAllTransction: builder.query({
            query:() => ({
                url:"/user-dashboard/user-allTransactions",
                method:"GET"
            })
        })
    })
})

export default userAllTransactionApi