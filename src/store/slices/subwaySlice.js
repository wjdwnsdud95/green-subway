import { createSlice } from "@reduxjs/toolkit";
import { subwaystationIndex } from '../thunks/subwayThunk.js'

const subwaystationSlice = createSlice({
  name: 'subwaystationSlice',
  initialState:{
    list: [],
  },

  reducers : {
    setList(state, action){
      state.list = action.payload;
    },
  },

  extraReducers: builder =>{
    builder
      .addCase(subwaystationIndex.fulfilled,(state,action)=>{
        console.log("✅ 데이터 불러오기 성공:", action.type);
        state.list = action.payload;
      })
      .addMatcher(
        action =>  action.type.startsWith('subwaystationSlice') && action.type.endsWith('/pending'),
        (state, action) => {
          console.log('⏳ 처리중입니다...', action.type);
        }
      )
      .addMatcher(
        action => action.type.startsWith('subwaystationSlice') && action.type.endsWith('/rejected'),
        (state, action) => {
          console.error("❌ 에러 발생:", action.error);
        }
      )
  }
})


export const { setList } = subwaystationSlice.actions;
export default subwaystationSlice.reducer;