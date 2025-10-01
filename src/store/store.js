import { configureStore } from "@reduxjs/toolkit";
import busReducer from "./slices/busSlice.js";
import kakaoReducer from "./slices/kakaoSlice.js";

export const store = configureStore({
  reducer: {
     bus: busReducer,
     kakao: kakaoReducer
    },
});

export default store;