import { configureStore } from "@reduxjs/toolkit"
import subwaystationReducer from './slices/subwaySlice.js'

export default configureStore({
  reducer:{
    subwaystationSlice : subwaystationReducer,
  }
});