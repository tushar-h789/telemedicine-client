import baseApi from "../../api/baseApi";

const userRefundApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    refundClaim: builder.mutation({
      query: (id) => {
        return {
          url: `/refund/refund-money-add-wallet/${id}`,
          method: "POST",
        };
      },
    }),

    refundWithdraw: builder.mutation({
        query: ({ banking_id, formData }) => {
          return {
            url: `/withdraw/withdraw-money/${banking_id}`,
            method: "POST",
            body: formData,
            headers: {
                "Content-Type": "application/json",
              },
          };
        },
      }),
      
    
  }),
});

export default userRefundApi;
