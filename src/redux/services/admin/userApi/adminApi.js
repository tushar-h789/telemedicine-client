import baseApi from "../../../api/baseApi";
import { decodeToken } from '@/src/utils/jwtDecode';

const adminApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAllUsers: builder.query({
      query: () => ({
        url: "/admin/user",
        method: "GET",
      }),
      transformResponse: (response) => {
        const currentUserRole = localStorage.getItem('userType');
        const token = localStorage.getItem('token');
        const decodedToken = token ? decodeToken(token) : null;
        const currentUserId = decodedToken?.sub;

        const users = response.data.filter(user => {
          if (user._id === currentUserId) {
            return false;
          }

          if (currentUserRole === 'user') {
            return user.type === 'coach';
          } else if (currentUserRole === 'coach') {
            return user.type === 'user';
          }
          return false;
        });
        return users;
      },
    }),
  }),
});

export const { useGetAllUsersQuery } = adminApi;
