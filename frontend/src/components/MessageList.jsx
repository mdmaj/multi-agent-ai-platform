import { useEffect, useRef } from 'react'
import { useSelector } from 'react-redux'
import MessageBubble from './MessageBubble';
import LoadingAnimation from './LoadingAnimation';

const MessageList = () => {
  const scrollContainerRef = useRef(null)
  const { selectedConversation } = useSelector((state) => state.conversation);
  const { messages, isSending } = useSelector((state) => state.message);
  const visibleMessages = messages.filter((message) => (
    message?.role === "user" || message?.role === "assistant"
  ));

  useEffect(() => {
    const container = scrollContainerRef.current
    if (!container) {
      return
    }

    container.scrollTo({
      top: container.scrollHeight,
      behavior: "auto"
    })
  }, [visibleMessages.length, isSending])

  if (!selectedConversation) {
    return (
      <div className="flex min-h-0 flex-1 flex-col items-center justify-center gap-4 overflow-hidden text-center">
          <div className='flex flex-col gap-1.5'>
            <h1 className='text-[20px] font-semibold text-slate-200 tracking-tight'>Multi Ai Agent</h1>
            <p className=' text-[15px] font-semibold text-slate-200 tracking-tight'>How Can I help you?</p>
            <p className='text-[13px] text-slate-600 max-w-[260px] leading-relaxed'>Ask me anything - Code, Ideas, Explanation, or just a Quick question.</p>
          </div>

          <div className='flex flex-wrap justify-center gap-2 mt-1' >
            {["Write a Netflix Clone", "Explain Redis", "Build a Dashboard"].map((e)=>(
                <button key={e} className='text-[12px] text-slate-400 bg-white/[0.04] border border-white/[0.07] px-2 py-1.5 rounded-lg hover:bg-white/[0.08] hover:text-slate-200 transition-colors duration-150 cursor-pointer '>
                    {e }
                </button>
            ))}
          </div>
        </div>
    );
  }

  return (
    <div
      ref={scrollContainerRef}
      className="min-h-0 flex-1 space-y-5 overflow-y-auto px-3 py-4 sm:px-6 sm:py-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >
      {visibleMessages.length === 0 ? (
        <div className="flex min-h-full flex-col items-center justify-center gap-4 text-center">
          <div className='flex flex-col gap-1.5'>
            <h1 className='text-[20px] font-semibold text-slate-200 tracking-tight'>Multi Ai Agent</h1>
            <p className=' text-[15px] font-semibold text-slate-200 tracking-tight'>How Can I help you?</p>
            <p className='text-[13px] text-slate-600 max-w-[260px] leading-relaxed'>Ask me anything - Code, Ideas, Explanation, or just a Quick question.</p>
          </div>
          <div className='flex flex-wrap justify-center gap-2 mt-1' >
            {["Write a Netflix Clone", "Explain Redis", "Build a Dashboard"].map((e)=>(
                <button key={e} className='text-[12px] text-slate-400 bg-white/[0.04] border border-white/[0.07] px-2 py-1.5 rounded-lg hover:bg-white/[0.08] hover:text-slate-200 transition-colors duration-150 cursor-pointer '>
                    {e }
                </button>
            ))}
          </div>
        </div>
      ) : (
        visibleMessages.map((message, index) => (
          <div key={message?._id || message?.id || `${message?.role || "message"}-${index}`}>
                <MessageBubble
                  role={message?.role}
                  content={message?.content}
                  images={message?.images}
                />
          </div>
        ))
      )}
      {isSending && (
        <div className="pt-1" role="status" aria-live="polite" aria-label="Generating response">
          <LoadingAnimation />
        </div>
      )}
    </div>
  );
}

export default MessageList
