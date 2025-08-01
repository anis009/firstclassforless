import { createSlice } from "@reduxjs/toolkit";
const initialState = {
  count: 0,
};
// Actual Slice
export const counterSlice = createSlice({
  name: "counter",
  initialState,
  reducers: {
    // Action to set the authentication status
    // add: (state, action) => {
    //   return {
    //     ...state,
    //     count: action.payload,
    //   };
    // },
    add: (state, action) => {
      state.count++;
    },
    minus: (state, action) => {
      state.count--;
    },
  },
});

export const { add, minus } = counterSlice.actions;

export default counterSlice.reducer;
