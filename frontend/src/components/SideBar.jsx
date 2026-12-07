import { Coins, LogOut, Menu, MessageSquare, PanelLeftIcon, PanelRight, PenBoxIcon, Plus, User } from "lucide-react";
import { useEffect, useState } from "react";
import { getConversations } from "../features/getConversations.js";
import { useDispatch, useSelector } from "react-redux";
import {
  addConversation,
  setConversations,
  setSelectedConversation,
} from "../redux/conversationSlice";
import { createConversation } from "../features/createConversation";
import logOut from "../features/logOut.js";
import { setUserdata } from "../redux/userSlice.js";
import BillingDrawer from "./BillingDrawer.jsx";

const SideBar = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [imageError, setImageError] = useState(false)
  const [showBilling, setShowBilling] =useState(false)
  const dispatch = useDispatch();
  const conversations = useSelector(
    (state) => (
      Array.isArray(state.conversation?.conversations)
        ? state.conversation.conversations
        : []
    )
  );
  const selectedConversation = useSelector(
    (state) => state.conversation?.selectedConversation
  );
  const {userData} = useSelector(state => state.user)
  const avatarUrl =
    userData?.avatar || userData?.photoURL || userData?.picture || "";

  useEffect(() => {
    setImageError(false);
  }, [avatarUrl]);

  useEffect(() => {
    const getConv = async () => {
      const data = await getConversations();
      dispatch(setConversations(data));
    };

    getConv();
  }, [dispatch]);

  const handleCreateConversation = async ()=>{
    const data =await createConversation()
    dispatch(addConversation(data))
    dispatch(setSelectedConversation(data))
    setMobileOpen(false)
  }

  if (collapsed) {
    return (
      <div className="flex flex-col items-center w-[50px] h-screen bg-[#0d0f14] border-r border-white/[.06] shrink-0 relative z-50">
        <button
          type="button"
          onClick={() => setCollapsed(false)}
          aria-label="Expand sidebar"
          className="flex items-center justify-center w-9 h-9 rounded-xl text-slate-500 hover:text-slate-200 hover:bg-white/[0.05] transition-colors duration-150 bg-transparent border-none cursor-pointer mb-1"
        >
          <PanelRight />
        </button>

        <button
        onClick={handleCreateConversation}
        className="flex items-center justify-center mt-6 w-9 h-9 rounded-xl text-slate-500 hover:text-slate-200 hover:bg-white/[0.05] transition-colors duration-150 bg-transparent border-none cursor-pointer">
            <Plus size={17} />
        </button>

         
        <div className="flex-1 overflow-y-auto pt-10 px-2.5 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
           {conversations.map((conversation) => {
             const isActive =
               selectedConversation?._id === conversation?._id;

             return (
               <button
                 key={conversation._id}
                 onClick={() => {
                   dispatch(setSelectedConversation(conversation))
                   setMobileOpen(false)
                 }}
                 className={`flex w-full min-w-0 items-center gap-2.5 cursor-pointer mb-0.5 px-3 py-2.5 rounded-[10px] border text-left transition-colors duration-150 ${
                   isActive
                     ? "bg-indigo-500/10 border-indigo-500/[0.10]"
                     : "bg-transparent border-transparent hover:text-white"
                 }`}
               >
                <div className={`flex items-center justify-center shrink-0 w-[20px] h-[28px] rounded-lg transition-colors duration-150 ${isActive ? "bg-indigo-500/15 text-indigo-400" : "bg-white/[0.05] text-slate-500"} `}>
                    <MessageSquare size={15} />
                </div>
                 
               </button>
             );
           })}
         </div>

         <div className="relative shrink-0">
                    {avatarUrl && !imageError ? (
                        <img
                          className="w-9 mb-6 h-9 rounded-[10px] object-cover border-2 border-indigo-500/25"
                          src={avatarUrl}
                          alt="User avatar"
                          onError={() => setImageError(true)}
                        />
                    ) : (
                        <div className="flex items-center justify-center w-9 h-9 rounded-[10px] border-2 border-indigo-500/25">
                          <User size={18} />
                        </div>
                    )}
                </div>
      </div>

   
    );
  }

  return (
    <>
    {!mobileOpen && (
      <button
        type="button"
        onClick={() => setMobileOpen(true)}
        aria-label="Open sidebar"
        className="lg:hidden fixed top-3.5 left-4 z-50 flex items-center justify-center w-8 h-8 rounded-lg bg-[#0d0f14] border border-white/[0.06] text-slate-400 hover:text-slate-200 transition-colors duration-150 cursor-pointer"
      >
        <Menu size={18} />
      </button>
    )}
    {mobileOpen && (
      <button
        type="button"
        onClick={() => setMobileOpen(false)}
        aria-label="Close sidebar"
        className="fixed inset-0 z-40 bg-black/50 lg:hidden"
      />
    )}
    <div className={`fixed inset-y-0 left-0 z-50 h-screen w-[270px] shrink-0 transform bg-[#0d0f14] border-r border-white/[0.06] transition-transform duration-200 lg:static lg:translate-x-0 ${mobileOpen ? "translate-x-0" : "-translate-x-full"}`}>
      <div className="flex flex-col h-full">


        {/* sidebar Header  */}
        <div className="flex items-center gap-2.5 px-4 py-4 border-b border-white/[0.06]">
          <div
            onClick={() => setCollapsed(true)}
            className="hidden lg:flex items-center justify-center w-7 h-7 rounded-lg text-slate-500 hover:text-slate-200 hover:bg-white/[0.05] transition duration-150 bg-transparent border-none cursor-pointer"
          >
            <PanelLeftIcon />
          </div>
          <span className="text-[16px] font-semibold text-slate-100 tracking-tight flex-1">
            Multi_Agent AI
          </span>
          <span className="text-[10px] font-medium text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 px-2 py-0.5 rounded-full tracking-wide">
            free
          </span>
          <button
            onClick={handleCreateConversation}
            className="flex items-center justify-center w-7 h-7 rounded-lg text-slate-500 hover:text-slate-200 hover:bg-white/[0.05] transition-colors duration-150 bg-transparent"
          >
            <PenBoxIcon size={14} />
          </button>
        </div>

        {/* Sidebar Conversation  */}
        <div className="px-4 pt-4 pb-1">
          <button
            onClick={handleCreateConversation}
            className="w-full flex items-center justify-center gap-2 text-sm font-medium text-white bg-linear-to-br from-indigo-500 to-violet-700 rounded-xl py-2.5 border-none cursor-pointer hover:opacity-90 transition-opacity duration-150"
          >
            <Plus />
            New Chat
          </button>
        </div>

        {/* SideBar Conversation History  */}
        {
            conversations.length === 0
            ?
            <div className="px-5 pt-4 pb-1.5 text-[10.5px] font-semibold uppercase tracking-widest">
                No Recent Conversations
            </div>
            :
            (
                <div className="px-5 pt-4 pb-1.5 text-[10.5px] font-semibold uppercase tracking-widest">
                    Recents
                </div>
            )
        }

         {/* Scrollbar History  */}
        <div className="flex-1 overflow-y-auto px-2.5 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
           {conversations.map((conversation) => {
             const isActive =
               selectedConversation?._id === conversation?._id;

             return (
               <button
                 key={conversation._id}
                 onClick={() => {
                   dispatch(setSelectedConversation(conversation))
                   setMobileOpen(false)
                 }}
                 className={`flex w-full min-w-0 items-center gap-2.5 cursor-pointer mb-0.5 px-3 py-2.5 rounded-[10px] border text-left transition-colors duration-150 ${
                   isActive
                     ? "bg-indigo-500/10 border-indigo-500/[0.10]"
                     : "bg-transparent border-transparent hover:text-white"
                 }`}
               >
                <div className={`flex items-center justify-center shrink-0 w-[28px] h-[28px] rounded-lg transition-colors duration-150 ${isActive ? "bg-indigo-500/15 text-indigo-400" : "bg-white/[0.05] text-slate-500"} `}>
                    <MessageSquare size={15} />
                </div>
                 <span className={`text-[13px] font-medium truncate ${isActive ? "text-slate-100 " : "text-slate-300"} `}>
                    {conversation.title || "New Chat"}
                </span>
               </button>
             );
           })}
         </div>

         <div className="mx-2.5 h-px bg-white/[0.06]" />

         {/* Profile Section  */}
        <div className="px-3.5 py-3.5">
           {userData ? 
           (<div className="flex items-center gap-2.5 cursor-pointer rounded-xl px-3 py-2.5 hover:bg-white/[0.06] transition-colors duration-150">
                <div className="relative shrink-0">
                    {avatarUrl && !imageError ? (
                        <img
                          className="w-9 h-9 rounded-[10px] object-cover border-2 border-indigo-500/25"
                          src={avatarUrl}
                          alt="User avatar"
                          onError={() => setImageError(true)}
                        />
                    ) : (
                        <div className="flex items-center justify-center w-9 h-9 rounded-[10px] border-2 border-indigo-500/25">
                          <User size={18} />
                        </div>
                    )}
                </div>

                <div className="flex-1 min-w-0">
                    <p className="text-[13.5px] font-semibold text-slate-100 truncate ">{userData?.name || "User"} </p>
                    <p className="text-[11px] text-slate-600 mt-px">{"Free Plan"}</p>
                </div>

                <div className="flex gap-1">
                    <button 
                    onClick={()=>setShowBilling(true)}
                    className="flex items-center justify-center w-7 h-7 rounded-[7px] border-none bg-transparent  text-yellow-600 cursor-pointer hover:bg-white/[0.08] hover:text-slate-400 transition-all duration-150">
                        < Coins size={16} />
                    </button>

                    <button 
                    onClick={()=>{
                        logOut();
                        dispatch(setUserdata(null))
                    }}
                    className="flex items-center justify-center w-7 h-7 rounded-[7px] border-none bg-transparent  text-slate-600 cursor-pointer hover:bg-white/[0.08] hover:text-slate-400 transition-all duration-150">
                        <LogOut size={16} />  
                    </button>
                </div>
           </div>) :  
           <button>
             Login
            </button>}
        </div>
      </div>

    </div>
    <BillingDrawer
      open={showBilling}
      onClose={() => setShowBilling(false)}
    />
    </>
  );


  
};

export default SideBar;
