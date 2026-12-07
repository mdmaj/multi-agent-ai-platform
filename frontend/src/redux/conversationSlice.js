import { createSlice } from "@reduxjs/toolkit";

const conversationSlice=createSlice({
    name:"conversation",
    initialState:{
        conversations:[],
        selectedConversation:null
    },
    reducers:{
        setConversations:(state,action)=>{
            state.conversations = Array.isArray(action.payload)
                ? action.payload
                : []
        },
        addConversation:(state, action)=>{
            if (action.payload && !Array.isArray(action.payload)) {
                state.conversations.unshift(action.payload)
            }
        },
        setSelectedConversation:(state, action)=>{
            state.selectedConversation = action.payload  
        },
        setConversationTitle:(state, action)=>{
            const {title, conversationId} = action.payload
            state.conversations = state.conversations.map((conv)=>{
                return conv._id === conversationId
                    ? {...conv, title}
                    : conv
            })

            if(state.selectedConversation?._id === conversationId){
                state.selectedConversation = {
                    ...state.selectedConversation,
                    title
                }
            }
        }
    }
})

export const {
    setConversations,
    addConversation,
    setSelectedConversation,
    setConversationTitle
} = conversationSlice.actions
export default conversationSlice.reducer