import { createSlice } from "@reduxjs/toolkit";
import { subwayStationDetailIndex } from "../thunks/subwayStationDetailThunk.js";

const subwayStationDetailSlice = createSlice({
  name: 'subwayStationDetailSlice',
  initialState: {
    subwayInfo: {}, // 역 기본 정보
    realtimeArrivalList: [], // 실시간 도착 정보
    loading: false,
    error: null,
  },
  reducers: {
    setSubwayInfo(state, action) {
      state.subwayInfo = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
    .addCase(subwayStationDetailIndex.pending, (state) => {
      state.loading = true;
      state.error = null;
    })
    .addCase(subwayStationDetailIndex.fulfilled, (state, action) => {
      state.loading = false;
      state.realtimeArrivalList = action.payload;
    })
    .addCase(subwayStationDetailIndex.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    })
  }
});

export const {
  setSubwayInfo
} = subwayStationDetailSlice.actions;

export default subwayStationDetailSlice.reducer;