import { createSlice } from "@reduxjs/toolkit";
import { YOUTUBE_LIVE_COUNT } from "./Constants";

const ChatSlice=createSlice({
    name:"chat",
    initialState:{
        messages:[]
    },
    reducers:{
        addMessage:(state,action)=>{
            state.messages.splice(YOUTUBE_LIVE_COUNT,1);
              state.messages.push(action.payload);
        }
    }
});
export const {addMessage}=ChatSlice.actions;
export default ChatSlice.reducer;