import { configureStore } from '@reduxjs/toolkit';
import messageReducer from './features/message/messageSlice';
import authReducer from './features/auth/authSlice';
import callReducer from './features/call/callSlice';
import baseApi from './api/baseApi';
import webRTCReducer from './features/webrtc/webrtcSlice';
import chatReducer from './features/chat/chatSlice';
import notificationReducer from './features/notification/notificationSlice';

export const store = configureStore({
  reducer: {
    [baseApi.reducerPath]: baseApi.reducer,
    message: messageReducer,
    auth: authReducer,
    call: callReducer,
    webRTC: webRTCReducer,
    chat: chatReducer,
    notification: notificationReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(baseApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
