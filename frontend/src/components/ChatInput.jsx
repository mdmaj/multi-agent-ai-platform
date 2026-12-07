import { Code2, FileText, ImageIcon, MessageSquare, Mic, Paperclip, Presentation, Search, Send, X, Zap } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import sendMessage from "../features/sendMessage"
import getMessages from "../features/getMessages.js"
import { useDispatch, useSelector } from "react-redux"
import { addMessage, setArtifacts, setMessages, setSending as setSendingState } from "../redux/messageSlice.js"
import { createConversation } from "../features/createConversation.js"
import { addConversation, setConversationTitle, setSelectedConversation } from "../redux/conversationSlice.js"
import { updateConversation } from "../features/updateConversation.js"
import { setUserdata } from "../redux/userSlice.js"


const ChatInput = () => {
    const [value, setValue] = useState('')
    const [selectedAgent, setSelectedAgent] = useState("auto")
    const [error, setError] = useState('')
    const {selectedConversation} = useSelector(state => state.conversation)
    const dispatch = useDispatch()
    const [sending, setSending] = useState(false)
    const [selectedFile, setSelectedFile] = useState(null)
    const [selectedFilePreview, setSelectedFilePreview] = useState(null)
    const fileRef = useRef(null)
    const messagePreviewUrls = useRef(new Set())

    useEffect(() => {
        if (!selectedFile?.type.startsWith("image/")) {
            setSelectedFilePreview(null)
            return
        }

        const previewUrl = URL.createObjectURL(selectedFile)
        setSelectedFilePreview(previewUrl)

        return () => URL.revokeObjectURL(previewUrl)
    }, [selectedFile])

    useEffect(() => {
        return () => {
            messagePreviewUrls.current.forEach((url) => URL.revokeObjectURL(url))
        }
    }, [])

    const handleSendMessage = async ()=>{
        const prompt = value.trim()
        if (!prompt || sending) {
            return
        }
        setSending(true)
        setError('')
        dispatch(setSendingState(true))

        try {
            let conversation = selectedConversation
            if (!conversation?._id) {
                conversation = await createConversation()
                if (!conversation?._id) {
                    throw new Error("Unable to create a conversation.")
                }

                dispatch(addConversation(conversation))
                dispatch(setSelectedConversation(conversation))
            }

            if (conversation.title === "New Chat") {
                await updateConversation({
                    id: conversation._id,
                    title: prompt
                })
                conversation = {
                    ...conversation,
                    title: prompt
                }
                dispatch(setConversationTitle({
                    conversationId: conversation._id,
                    title: prompt
                }))
            }
            dispatch(setSelectedConversation(conversation))
            const messagePreviewUrl = selectedFile?.type.startsWith("image/")
                ? URL.createObjectURL(selectedFile)
                : null
            if (messagePreviewUrl) {
                messagePreviewUrls.current.add(messagePreviewUrl)
            }

            const userMessage = {
                role: "user",
                content: prompt,
                images: messagePreviewUrl ? [messagePreviewUrl] : []
            }
            dispatch(addMessage(userMessage))
            setValue('')


            const formData = new FormData()
            formData.append("prompt", prompt)
            formData.append("conversationId", conversation?._id)
            formData.append("agent", selectedAgent.toLowerCase())
            if (selectedFile) {
                formData.append("file", selectedFile)
            }

            const response = await sendMessage(formData)
            setSelectedFile(null)
            if (response?.user) {
                dispatch(setUserdata(response.user))
            }
            dispatch(setArtifacts(
                response?.artifacts ? [response.artifacts] : []
            ))
            const fetchedMessages = await getMessages(conversation._id)
            const messages = Array.isArray(fetchedMessages) ? fetchedMessages : []
            if (messagePreviewUrl) {
                const userMessageIndex = [...messages]
                    .map((message, index) => ({ message, index }))
                    .reverse()
                    .find(({ message }) => (
                        message?.role === "user" && message?.content === prompt
                    ))?.index

                if (userMessageIndex !== undefined) {
                    messages[userMessageIndex] = {
                        ...messages[userMessageIndex],
                        images: [messagePreviewUrl],
                    }
                } else {
                    messages.push(userMessage)
                }
            }
            dispatch(setSelectedConversation(conversation))
            dispatch(setMessages(messages))
        } catch (error) {
            setError(
                error.response?.data?.message || error.message || "Unable to send message."
            )
        } finally {
            setSending(false)
            dispatch(setSendingState(false))
        }
    }

    const agents=[
        {
            id:"auto",
            icon:Zap,
            label:"Auto"
        },
        {
            id:"chat",
            icon:MessageSquare,
            label:"Chat"
        },
        {
            id:"search",
            icon:Search,
            label:"Search"
        },
        {
            id:"coding",
            icon:Code2,
            label:"Coding"
        },
        {
            id:"pdf",
            icon:FileText,
            label:"PDF"
        },
        {
            id:"ppt",
            icon:Presentation,
            label:"PPT"
        },
        {
            id:"vision",
            icon:ImageIcon,
            label:"vision"
        }
    ]
    
  return (
    <div className="w-full shrink-0 overflow-hidden border-t border-white/[0.06] bg-[#0d0f14] px-3 py-4 md:px-5">
      <div className="flex flex-col gap-2 bg-white/[0.08] border border-white/[0.07] rounded-2xl px-4 pt-3.5 pb-3">

      <div className="flex w-[80%] gap-2 pr-2 flex-wrap ">
        {
            agents.map((agent)=>{
                const isActive = selectedAgent === agent.id
                const Icon = agent.icon
                return (
                    <div 
                    onClick={()=>setSelectedAgent(agent.id)}
                    className={`flex-shrink-0 cursor-pointer inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-medium border transition-all ${isActive 
                        ? "bg-gradient-to-r from-indigo-500 to-violet-600 text-white border-transparent shadow-[0_1px_8px_rgba(99, 182, 241, .35)]":"bg-white/[0.08] text-slate-400 border-white/[0.06] hover:bg-white/[0.07] " } `}>

                            <Icon size={14} className={isActive ? "text-white" :"text-slate-500"} />
                            {agent.label}

                    </div>
                )
            })
        }
      </div>
        {error && (
            <p className="text-sm text-red-400" role="alert">
                {error}
            </p>
        )}
        {selectedFile && (
            <div className="flex items-center gap-3 rounded-xl border border-white/[0.08] bg-black/10 p-2">
                {selectedFilePreview ? (
                    <img
                        src={selectedFilePreview}
                        alt={selectedFile.name}
                        className="h-14 w-14 rounded-lg object-cover"
                    />
                ) : (
                    <FileText size={22} className="text-slate-400" />
                )}
                <span className="min-w-0 flex-1 truncate text-xs text-slate-300">
                    {selectedFile.name}
                </span>
                <button
                    type="button"
                    aria-label="Remove selected file"
                    onClick={() => setSelectedFile(null)}
                    className="rounded-lg p-1 text-slate-500 hover:bg-white/[0.08] hover:text-slate-200"
                >
                    <X size={15} />
                </button>
            </div>
        )}
        <textarea
        onChange={(e) => setValue(e.target.value)}
        value={value}
        placeholder="Ask Anything.."
        className="w-full resize-none border-none bg-transparent text-[14px] leading-relaxed text-slate-200 outline-none ring-0 placeholder:text-slate-600 focus:border-none focus:outline-none focus:ring-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden disabled:opacity-50"
        rows={3}
        />

        <div className="flex items-center justify-between">
            <div className='flex items-center gap-1'>
                <input type="file" accept="application/pdf,image/*" hidden ref={fileRef} onChange={(e)=>{
                    const file = e.target.files?.[0]
                    e.target.value = ""
                    if (!file) {
                        return
                    }

                    const isSupportedType = file.type === "application/pdf" || file.type.startsWith("image/")
                    const maxFileSize = 20 * 1024 * 1024
                    if (!isSupportedType) {
                        setError("Only PDF and image files are allowed.")
                        setSelectedFile(null)
                        return
                    }
                    if (file.size > maxFileSize) {
                        setError("Files must be 20 MB or smaller.")
                        setSelectedFile(null)
                        return
                    }
                    setError("")
                    setSelectedFile(file)
                }} />
                <button type="button" aria-label="Attach a file" className="flex items-center justify-center w-8 h-8 rounded-lg text-slate-600 hover:text-slate-400 hover:bg-white/[0.05] border border-transparent hover:border-white/[0.06] transition-all duration-150 bg-transparent cursor-pointer " onClick={()=>fileRef.current?.click()}>
                    < Paperclip size={16}/>
                </button>
                <button className="flex items-center justify-center w-8 h-8 rounded-lg text-slate-600 hover:text-slate-400 hover:bg-white/[0.05] border border-transparent hover:border-white/[0.06] transition-all duration-150 bg-transparent cursor-pointer ">
                    <Mic size={16} />
                </button>
            </div>

            <button 
            onClick={handleSendMessage}
            disabled={!value.trim() || sending}
            className={`flex items-center justify-center w-8 h-8 rounded-lg border-none cursor-pointer transition-all duration-150 
            ${value.trim()? "bg-linear-to-br from-indigo-500 to-violet-700 hover:opacity-90 text-white" : "bg-white/[0.05] text-slate-600 cursor-not-allowed" } `}>
                <Send size={16} />
            </button>
        </div>
      </div>
    </div>
  )
}

export default ChatInput
