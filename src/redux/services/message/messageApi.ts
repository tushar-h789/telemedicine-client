import baseApi from "../../api/baseApi";

const messageApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    createConversation: builder.mutation({
      query: (data) => ({
        url: "/chat/conversation",
        method: "POST",
        body: data,
      }),
    }),
    getMessages: builder.query({
      query: (conversationId) => ({
        url: `/chat/messages/${conversationId}`,
        method: "GET",
      }),
    }),
    sendMessage: builder.mutation({
      query: (data) => ({
        url: "/chat/messages",
        method: "POST",
        body: data,
      }),
    }),
    getUserMessages: builder.query({
      query: () => ({
        url: "/messages/users",
        method: "GET",
      }),
    }),
  }),
});

export const {
  useCreateConversationMutation,
  useGetMessagesQuery,
  useSendMessageMutation,
  useGetUserMessagesQuery,
} = messageApi;

export default messageApi;