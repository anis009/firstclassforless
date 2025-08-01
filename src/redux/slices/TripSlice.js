import { createSlice } from "@reduxjs/toolkit";
const initialState = {
  tripType: "one-way-trip",
};
// Actual Slice
export const tripSlice = createSlice({
  name: "trip",
  initialState,
  reducers: {
    setTrip: (state, action) => {
      state.tripType = action.payload;
    },
  },
});

export const { setTrip } = tripSlice.actions;

export default tripSlice.reducer;
