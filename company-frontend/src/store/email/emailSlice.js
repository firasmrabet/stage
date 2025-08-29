import { createSlice } from '@reduxjs/toolkit';

const emailSlice = createSlice({
  name: 'email',
  initialState: {
    sending: false,
    success: null,
    error: null,
  },
  reducers: {
    sendEmailRequest(state) {
      state.sending = true;
      state.success = null;
      state.error = null;
    },
    sendEmailSuccess(state) {
      state.sending = false;
      state.success = true;
    },
    sendEmailFailure(state, action) {
      state.sending = false;
      state.success = false;
      state.error = action.payload;
    },
    resetSuccessState(state) {
      state.success = null;  
    },
  },
});

export const { sendEmailRequest, sendEmailSuccess, sendEmailFailure , resetSuccessState  } = emailSlice.actions;

export default emailSlice.reducer;
