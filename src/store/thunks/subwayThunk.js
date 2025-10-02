import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const subwaystationIndex = createAsyncThunk(
  'subwaystationSlice/subwaystationIndex',
  async (stationName, { rejectWithValue }) => {
    try {
      const url = `${import.meta.env.VITE_SEOUL_OPEN_API_BASE_URL}${import.meta.env.VITE_SEOUL_OPEN_API_KEY}${import.meta.env.VITE_SEOUL_OPEN_API_TYPE}${import.meta.env.VITE_SEOUL_OPEN_API_SERVICE_SEARCH_STATION_NAME}/1/799/${encodeURIComponent(stationName)}`;
      console.log("요청 URL:", url);
      const response = await axios.get(url);

      return response.data.SearchInfoBySubwayNameService.row;
    }
    
    catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export {
  subwaystationIndex,
}