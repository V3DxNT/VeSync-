import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { 
  AI_CHAT_ID, 
  fetchConversations, 
  setCurrentConversation, 
  fetchAllUsers, 
  createConversation 
} from '../store/chatSlice';
import { logoutUser } from '../store/authSlice';
import toast from 'react-hot-toast';

const Sidebar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  
  const { conversations, currentConversation, allUsers } = useSelector((state) => state.chat);
  const { user: currentUser } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(fetchConversations());
  }, [dispatch]);

  const handleOpenNewChat = () => {
    dispatch(fetchAllUsers());
    setIsModalOpen(true);
  };

  const handleConversationSelect = (conversationId) => {
    dispatch(setCurrentConversation(conversationId));
    navigate(`/home/chats/${conversationId}`);
  };

  const handleStartChat = async (targetUserId, username) => {
    if (isCreating) return;
    
    setIsCreating(true);
    try {
      const resultAction = await dispatch(createConversation(targetUserId));
      
      if (createConversation.fulfilled.match(resultAction)) {
        const newConvo = resultAction.payload;
        setIsModalOpen(false);
        navigate(`/home/chats/${newConvo._id}`);
        toast.success(`Connected with ${username}`);
      } else {
        toast.error("Could not start conversation");
      }
    } catch (err) {
      toast.error("An error occurred");
    } finally {
      setIsCreating(false);
    }
  };

  const handleLogout = async () => {
    await dispatch(logoutUser());
    navigate('/login');
  };

  return (
    <div className="h-full flex flex-col bg-white border-r border-gray-100 overflow-hidden relative shrink-0">
      <div className="px-8 py-6 border-b border-gray-100 bg-white flex items-center justify-between sticky top-0 z-20">
        <div>
          <h2 className="text-3xl font-black tracking-tight mb-1.5">
            <span className="bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent">VeSync</span>
          </h2>
          <p className="text-[14px] font-semibold text-gray-400 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)] block"></span>
            {currentUser?.username || 'User'}
          </p>
        </div>
        <button 
          onClick={handleLogout}
          className="p-2.5 text-gray-400 hover:text-rose-500 hover:bg-rose-50 rounded-full transition-colors bg-gray-50"
          title="Logout"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M3 3a1 1 0 00-1 1v12a1 1 0 102 0V4a1 1 0 00-1-1zm10.293 9.293a1 1 0 001.414 1.414l3-3a1 1 0 000-1.414l-3-3a1 1 0 10-1.414 1.414L14.586 9H7a1 1 0 100 2h7.586l-1.293 1.293z" clipRule="evenodd" />
          </svg>
        </button>
      </div>
      <button 
        onClick={handleOpenNewChat}
        title="Start a Chat"
        className="absolute bottom-6 right-6 w-14 h-14 rounded-full bg-blue-500 hover:bg-blue-600 focus:outline-none active:scale-95 transition-all shadow-[0_4px_12px_rgba(59,130,246,0.3)] hover:shadow-[0_6px_16px_rgba(59,130,246,0.4)] flex items-center justify-center z-30 group"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white group-hover:rotate-12 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
        </svg>
      </button>
      <div className="flex-1 overflow-y-auto pl-6 pr-4 pb-20 pt-4 custom-scrollbar">
        <div className="px-2 pb-4 pt-2">
          <span className="text-[12px] font-bold text-gray-400 uppercase tracking-wider">Messages</span>
        </div>

        <div className="space-y-2">
          <button
            onClick={() => handleConversationSelect(AI_CHAT_ID)}
            className={`w-full text-left p-4 rounded-2xl transition-all flex items-center gap-4 group relative border
              ${currentConversation === AI_CHAT_ID ? 'bg-blue-50/50 border-blue-100 shadow-sm' : 'hover:bg-gray-50 border-transparent'}`}
          >
            <div className="w-14 h-14 rounded-full bg-blue-600 flex items-center justify-center text-white shadow-md shadow-blue-600/20 shrink-0">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <div className="flex-1 overflow-hidden">
              <p className="text-[16px] font-bold text-gray-900 group-hover:text-blue-700 transition-colors">VeSync AI</p>
              <p className="text-[13px] text-gray-500 truncate font-medium mt-0.5">Your Smart Assistant</p>
            </div>
          </button>
          {conversations?.map((convo) => (
            <button
              key={convo._id}
              onClick={() => handleConversationSelect(convo._id)}
              className={`w-full text-left p-4 rounded-2xl transition-all flex items-center gap-4 relative border
                ${currentConversation === convo._id ? 'bg-white border-gray-200 shadow-sm' : 'hover:bg-gray-50 border-transparent'}`}
            >
              <div className="w-14 h-14 rounded-full bg-blue-50 flex items-center justify-center text-blue-700 font-bold text-xl uppercase shrink-0 border border-blue-100">
                {convo.groupName?.charAt(0) || convo.participants?.find(p => p._id !== currentUser?._id)?.username?.charAt(0) || '#'}
              </div>
              <div className="flex-1 overflow-hidden">
                <p className="text-[16px] font-bold text-gray-900 group-hover:text-blue-700 transition-colors truncate">
                  {convo.groupName || convo.participants?.find(p => p._id !== currentUser?._id)?.username || 'Direct Chat'}
                </p>
                <p className="text-[13px] text-gray-400 font-medium truncate mt-0.5">Tap to view messages</p>
              </div>
            </button>
          ))}
        </div>
      </div>
      {isModalOpen && (
        <div className="absolute inset-0 z-50 bg-white flex flex-col animate-fade-slide-in">
          <div className="px-8 py-6 border-b border-gray-100 flex items-center justify-between">
            <h3 className="text-2xl font-bold text-gray-900">New Chat</h3>
            <button 
              onClick={() => setIsModalOpen(false)} 
              className="p-2.5 bg-gray-50 hover:bg-gray-100 rounded-full transition-colors text-gray-600"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          
          <div className="flex-1 overflow-y-auto p-6 space-y-3">
            <p className="px-2 text-[12px] font-bold text-gray-400 uppercase tracking-widest mb-4">Discover People</p>
            
            {allUsers && allUsers.length > 0 ? (
              allUsers.map((u) => (
                <button
                  key={u._id}
                  disabled={isCreating}
                  onClick={() => handleStartChat(u._id, u.username)}
                  className="w-full flex items-center gap-4 p-4 rounded-2xl hover:bg-blue-50 transition-all border border-transparent hover:border-blue-100 group disabled:opacity-50"
                >
                  <div className="w-14 h-14 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-xl uppercase shadow-sm group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    {u.username?.charAt(0)}
                  </div>
                  <div className="text-left">
                    <p className="text-[16px] font-bold text-gray-900 group-hover:text-blue-700">{u.username}</p>
                    <p className="text-[13px] text-gray-500 font-medium mt-0.5">Start securely syncing</p>
                  </div>
                </button>
              ))
            ) : (
              <div className="text-center py-16 px-6">
                <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
                   <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                   </svg>
                </div>
                <p className="text-[15px] text-gray-500 font-medium leading-relaxed">
                  No new people found.<br/>Everyone is already in your chat list!
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Sidebar;