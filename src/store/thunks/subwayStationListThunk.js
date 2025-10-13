import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const subwayStationIndex = createAsyncThunk(
  "subwayStationListSlice/subwayStationIndex",
  async () => {
    const base = "http://openapi.seoul.go.kr:8088/6c5856644c776e7335387550484868/json/SearchSTNBySubwayLineInfo";
    const tasks = [];
    for (let i = 1; i <= 9; i++) {
      const url = `${base}/1/999/%20/%20/${i}`;
      tasks.push(axios.get(url));
    }
    const results = await Promise.all(tasks);
    const merged = [];
    for (const r of results) {
      const rows = r.data.SearchSTNBySubwayLineInfo.row || [];
      merged.push(...rows);
    }
    return merged;
  }
);

export {
  subwayStationIndex
};