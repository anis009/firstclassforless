import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./slices/CounterSlice";
import tripSlice from "./slices/TripSlice";

export const store = configureStore({
	reducer: {
		counter: counterReducer,
		trip: tripSlice,
	},
});
