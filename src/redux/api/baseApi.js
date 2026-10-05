
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

import { logout } from "../features/auth/authSlice";

const baseQuery = fetchBaseQuery({
  baseUrl: process.env.NEXT_PUBLIC_API_URL,
  credentials: "include",
  prepareHeaders: (headers, { getState }) => {    const token = localStorage.getItem("token") || getState().auth.token;
    if (token) {
      headers.set("authorization", `Bearer ${token}`);
    }
    return headers;
  },
});



const baseQueryWithRefreshToken = async (args, api, extraOptions) => {
  let result = await baseQuery(args, api, extraOptions);

  // if (result.error.data.message === "Invalid ID") {
  //   api.dispatch(logOut());
  // }
  // console.log(result);
  

//   if (result?.error?.data?.success === false) {
//   const message =
//     typeof result?.error?.data?.message === "string"
//       ? result?.error.data?.message
//       : result?.error?.data?.message?.message || "Something went wrong";

//   toast.error(message);
// }

  if (result?.error?.data?.message === "User is not found, not decoded") {
    api.dispatch(logout());
  }

  if (result?.error?.status === 404) {
    // toast.error(${result?.error?.data.message});
  }

  if (result?.error?.status === 401 || result?.error?.data?.message === "Unauthorized" ) {
    // Clear storage and redirect to login
     if (typeof window !== "undefined" && window.location.pathname !== "/login" && window.location.pathname !== "/") {
    localStorage.clear();
    sessionStorage.clear();
    window.location.href = "/login";
  }
  return result;
  }

  // Update refresh token endpoint
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/refresh-token`, {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
  });
  // console.log("refresh", res);
  
  const data = await res.json();
  // console.log("data", data);
  if (data?.data?.accessToken) {
    const user = api.getState().auth.user;
    api.dispatch(
      setUser({
        user,
        token: data.data.accessToken,
      })
    );
    result = await baseQuery(args, api, extraOptions);
  } else {
    api.dispatch(logout());
  }
  return result;
};

const baseApi = createApi({
  reducerPath: "baseApi",
  baseQuery: baseQueryWithRefreshToken,
  tagTypes: ['user', 'coaches', 'appointment','HiredCoaches'], 
  endpoints: () => ({}),
});


export default baseApi;