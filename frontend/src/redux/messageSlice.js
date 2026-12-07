import { createSlice } from "@reduxjs/toolkit";

const messageSlice=createSlice({
    name:"message",
    initialState:{
        messages:[],
        artifacts:[],
        isSending:false
    },
    reducers:{
        setMessages:(state,action)=>{
            state.messages = Array.isArray(action.payload)
                ? action.payload
                : []
        },
        addMessage:(state,action)=>{
            state.messages.push(action.payload)
        },
        setArtifacts:(state,action)=>{
            state.artifacts = Array.isArray(action.payload)
            ? action.payload : []
        },
        setSending:(state,action)=>{
            state.isSending = Boolean(action.payload)
        }

    }
})

export const {
    setMessages,
    addMessage,
    setArtifacts,
    setSending
} = messageSlice.actions
export default messageSlice.reducer