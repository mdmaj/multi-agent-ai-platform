import { useEffect } from "react"
import ChatInput from "./ChatInput"
import MessageList from "./MessageList"
import Nav from "./Nav"
import { useDispatch, useSelector } from "react-redux"
import getMessages from "../features/getMessages.js"
import { setArtifacts, setMessages, setSending } from "../redux/messageSlice.js"


const ChatArea = () => {
    const {selectedConversation} =useSelector(state => state.conversation)
    const dispatch = useDispatch()
    useEffect(()=>{
        const getMesg= async () =>{
            if (!selectedConversation?._id) {
                dispatch(setMessages([]))
                dispatch(setArtifacts([]))
                dispatch(setSending(false))
                return
            }

            const data = await getMessages(selectedConversation._id)
            dispatch(setMessages(data))

            const latestArtifactMessage = [...data]
                .reverse()
                .find((message) => message?.artifacts)
            dispatch(setArtifacts(
                latestArtifactMessage?.artifacts
                    ? [latestArtifactMessage.artifacts]
                    : []
            ))
        }

        getMesg()
    },[dispatch, selectedConversation])
  return (
    <div className="flex h-full min-h-0 min-w-0 flex-1 flex-col">
      <Nav />
      <MessageList />
      <ChatInput />
    </div>
  )
}

export default ChatArea
