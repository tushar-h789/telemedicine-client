import baseApi from "../../api/baseApi";

export const appointmentApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    appointmentCreate: builder.mutation({
      query: (formData) => ({
        url: "/appointment/reserve-slot",
        method: "POST",
        body: formData,
      }),
      invalidatesTags: ["appointment","HiredCoaches"],
    }),

    subscriptionRequest: builder.mutation({
      query: (body) => ({
        url: "/appointment/reserve-subscription-coach-aprove",
        method: "POST",
        body,
      }),
      invalidatesTags: ["appointment"],
    }),

    getsubscriptionRequest: builder.query({
      query: () => ({
        url: "/user-dashboard/find-one-user-appointment-subscription",
        method:"GET",
      }),
      providesTags:["appointment"]
    }),

    subsriptionPayment: builder.mutation({
      query: (body) => ({
        url: "/appointment/reserve-subscription-with-pay",
        method: "POST",
        body,
      }),
      invalidatesTags: ["appointment","HiredCoaches"],
    }),

    appointmentPay: builder.mutation({
      query: (body) => ({
        url: "/appointment/reserve-appointment-with-pay",
        method: "POST",
        body,
      }),
      invalidatesTags: ["appointment"],
    }),

    appointmentSlotCheck: builder.mutation({
      query: ({ appointmentId, slotId }) => ({
        url: `/appointment/appointment-slot-check?appointmentId=${appointmentId}&slotId=${slotId}`,
        method: "PATCH",
      }),
      invalidatesTags: ["appointment"],
    }),
  }),
});

export const {
  useAppointmentCreateMutation,
  useAppointmentPayMutation,
  useGetsubscriptionRequestQuery,
  useSubscriptionRequestMutation,
  useSubsriptionPaymentMutation,
  useAppointmentSlotCheckMutation,
} = appointmentApi;
