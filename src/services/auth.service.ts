import axiosClient from '@/src/lib/axios';

export const AuthService = {
  register: async (data: {
    name: string;
    email: string;
    password: string;
    type: string;
    phone_number: string;
  }) => {
    const response = await axiosClient.post('/auth/register', data);
    return response.data;
  },

//   verify: async (data: { email: string; otp: string }) => {
//     const response = await axiosClient.post('/auth/verify', data);
//     return response.data;
//   },

verifi: async (data: {email: string, otp: string})=>{
    const response = await axiosClient.post('/auth/verify-email', data)
    return response.data
  },

  resend: async (data: {email: string})=>{
    const response = await axiosClient.post('/auth/resend-otp', data)
    return response.data
  },

  forgot: async (data: {email: string})=>{
    const response = await axiosClient.post('/auth/forgot-password', data)
    return response.data
  },

  reset: async (data: {email: string, otp: string, password: string})=>{
    const response = await axiosClient.post('/auth/reset-password', data)
    return response.data
  },

  login: async (data: { email: string; password: string }) => {
    const response = await axiosClient.post('/auth/login', data);
    return response.data;
  },

  // Add more auth related API calls
};