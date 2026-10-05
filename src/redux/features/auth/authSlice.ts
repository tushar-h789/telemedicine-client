"use client"
import {
  createSlice,
  createAsyncThunk,
} from "@reduxjs/toolkit";

const initialState = {
  user: null,
  token: null,
  isAuthenticated: false,
  loading: false,
  error: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null;
      state.token = null;
    },
  },
});



export const getCurrentUser = createAsyncThunk(
  "auth/getCurrentUser",
  async (_, { getState }) => {
    const state = getState() as { auth: AuthState };
    const token = state.auth.token || localStorage.getItem("token");

    if (!token) {
      throw new Error("No token found");
    }

    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/auth/me`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );


    const data = await response.json();
    console.log("data", data)

    if (!data.success) {
      throw new Error(data.message || "Failed to get user info");
    }

    return data;
  }
);

export const { logout } = authSlice.actions;
export default authSlice.reducer;