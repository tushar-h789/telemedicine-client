import baseApi from "../../api/baseApi";
import { logout } from "./authSlice";

// interface responseType {
//   token?: string;
//   data?: {
//     aut
//     type?: string;
//   };
// }
// interface UserData {
//   age?: string;
//   gender?: string;
//   address?: string;
//   country?: string;
//   selectedLanguages?: (string | { value: string })[];
//   type?: string;
//     message?: string;
//     avatar?: string;
//     email?: string;
//     name?: string;
//     phone?: string;
//     id?: string;
//   // Add any other fields you expect from the response
// }

// interface responseType {
//   token?: string;
//   success?: boolean;
//   message?: string;
//   data?: unknown;
//   authorization?: {
//     token?: string;
//     type?: string;
//     };
//   type?: string;
// }

const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    signin: builder.mutation({
      query: (credentials) => ({
        url: "/auth/login",
        method: "POST",
        body: credentials,
      }),
      transformResponse: (response) => {
        if (response["token"]) {
          // Store in localStorage
          localStorage.setItem("token", response["token"]);
          localStorage.setItem("userType", response?.["data"]?.type);

          // Set cookies

        }
        return response;
      },
    }),
    signup: builder.mutation({
      query: (userData) => ({
        url: "/auth/register",
        method: "POST",
        body: userData,
      }),
    }),

    verifyEmail: builder.mutation({
      query: (data) => ({
        url: "/auth/verify-email",
        method: "POST",
        body: data,
      }),
    }),

    forgot: builder.mutation({
      query: (data) => ({
        url: "/auth/forgot-password",
        method: "POST",
        body: data,
      }),
    }),

    verifyOTPAndResetPassword: builder.mutation({
      query: (data) => ({
        url: "/auth/reset-password",
        method: "POST",
        body: {
          email: data.email,
          token: data.token,
          password: data.password,
        },
      }),
    }),

    resend: builder.mutation({
      query: (data) => ({
        url: "/auth/resend-verification-email",
        method: "POST",
        body: data,
      }),
    }),

    reset: builder.mutation({
      query: (data) => ({
        url: "/auth/reset-password",
        method: "POST",
        body: data,
      }),
    }),

    me: builder.query({
      query: () => ({
        url: "/auth/me",
        method: "GET",
        // headers: {
        //   Authorization: `Bearer ${localStorage.getItem("token")}`,
        // },
      }),
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      transformResponse: (response: any) => {
        // console.log(response,"responsessssssssssssss")
        if (response?.["data"]?.type) {
          // Store user type in localStorage
          localStorage.setItem("userType", response?.["data"].type);
        }
        return response;
      },
      // Add this to automatically refetch when needed
      providesTags: ["user"],
    }),
    logout: builder.mutation<void, void>({
      query: () => ({
        url: "/auth/logout",
        method: "POST",
      }),
      async onQueryStarted(_, { dispatch }) {
        try {
          // Clear all storage
          localStorage.clear();
          sessionStorage.clear();

          document.cookie =
            "token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT; samesite=strict;";
          document.cookie =
            "tokenType=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT; samesite=strict;";
          document.cookie =
            "userType=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT; samesite=strict;";
          // Clear redux state
          dispatch(logout());

          // Redirect to login page
          window.location.href = "/login";
        } catch (err) {
          console.error("Logout error:", err);
        }
      },
    }),
    updetInfo: builder.mutation({
      query: (data) => {
        return {
          url: "/auth/update",
          method: "PATCH",
          body: data,
        };
      },
    }),
    sendMessage: builder.mutation({
      query: (data) => {
        return {
          url: "/contact/create",
          method: "POST",
          body: data,
        };
      },
    }),

    // =============================================

    getUserHiredCoaches: builder.query({
      query: () => ({
        url: "/user-dashboard/all-hired-coachs",
        method: "GET",
      }),
      providesTags: ["HiredCoaches"],
    }),
  }),
});

export default authApi;
// export const {
//   useSigninMutation,
//   useSignupMutation,
//   useVerifyEmailMutation,
//   useForgotMutation,
//   useResetMutation,
// useResendMutation
// } = authApi;
