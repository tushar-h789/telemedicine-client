import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface CallState {
  user: {
    img: string;
    name: string;
    title?: string;
    id?: string;
  } | null;
  isCallActive: boolean;
  callType: "audio" | "video";
  callId: string | null;
  id?: string;
}

const initialState: CallState = {
  user: null,
  isCallActive: true,
  callType: "audio",
  callId: null,
};

const callSlice = createSlice({
  name: "call",
  initialState,
  reducers: {
    setCallUser: (
      state,
      action: PayloadAction<{ img: string; name: string; title?: string ; id?:string}>
    ) => {
      state.user = action.payload;
    },
    setCallActive: (state, action: PayloadAction<boolean>) => {
      state.isCallActive = action.payload;
    },
    setCallType: (state, action: PayloadAction<"audio" | "video">) => {
      state.callType = action.payload;
    },
    setCallId: (state, action: PayloadAction<string | null>) => {
      state.callId = action.payload;
    },
    resetCall: (state) => {
      state.user = null;
      state.isCallActive = false;
      state.callId = null;
    },
  },
});

export const { setCallUser, setCallActive, setCallType, setCallId, resetCall } = callSlice.actions;
export default callSlice.reducer;