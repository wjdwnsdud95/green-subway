import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const subwayStationDetailIndex = createAsyncThunk(
  "subwayStationDetailSlice/subwayStationDetailIndex",
  async (stationName, { rejectWithValue }) => {
    try {
      const apiKey = "6c5856644c776e7335387550484868"; // 지하철 key 값
      const url = `http://swopenapi.seoul.go.kr/api/subway/${apiKey}/json/realtimeStationArrival/0/10/${stationName}`;
      const response = await axios.get(url);

      return response.data.realtimeArrivalList; // 도착 정보 배열
    }
    catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
)

export {
  subwayStationDetailIndex
};