import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import toast from 'react-hot-toast';
import { AI_CHAT_ID, fetchMessageHistory, generateAIResponse, addMessage, clearMessages } from '../store/chatSlice';
import socket from '../socket/socket';

const ChatArea = () => {
  const dispatch = useDispatch();
  const { currentConversation, messages, conversations } = useSelector((state) => state.chat);
  const { user: currentUser } = useSelector((state) => state.auth);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = React.useRef(null);

  const isAI = currentConversation === AI_CHAT_ID;
  const currentChatDetails = isAI 
    ? { groupName: 'VeSync AI', type: 'AI Assistant', status: 'Online' }
    : conversations?.find(c => c._id === currentConversation) || { groupName: 'Direct Chat', type: 'User', status: 'Offline' };

  useEffect(() => {
    if (currentConversation) {
      if (isAI) {
        dispatch(clearMessages());
        return;
      }
      dispatch(fetchMessageHistory(currentConversation));
    }
  }, [currentConversation, dispatch, isAI]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    if (currentConversation && !isAI) {
      socket.emit('join-room', currentConversation);
    }
  }, [currentConversation, isAI]);

  useEffect(() => {
    socket.on('new_message', (message) => {
      if (currentConversation && message.conversationId === currentConversation) {
        dispatch(addMessage({
          _id: message._id,
          content: message.text,
          sender: message.senderId === currentUser?._id ? 'user' : 'other',
          timestamp: message.createdAt
        }));
      }
    });

    socket.on('typing', () => {
      setIsTyping(true);
      if (window.typingTimeout) clearTimeout(window.typingTimeout);
      window.typingTimeout = setTimeout(() => setIsTyping(false), 2000);
    });

    return () => {
      socket.off('new_message');
      socket.off('typing');
    };
  }, [currentConversation, dispatch, currentUser?._id]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!inputValue.trim() || !currentConversation) return;

    if (!isAI) {
      const otherUser = currentChatDetails.participants?.find(p => p._id !== currentUser?._id);
      if(otherUser) {
          socket.emit("sendMessage", { receiverId: otherUser._id, text: inputValue });
          setInputValue('');
      } else {
        toast.error("User not found!");
      }
      return;
    }

    const userMessage = {
      content: inputValue,
      sender: 'user',
      timestamp: new Date(),
    };

    dispatch(addMessage(userMessage));
    setInputValue('');
    setIsLoading(true);

    try {
      const aiHistory = messages.map(msg => ({
        role: msg.sender === 'user' ? 'user' : 'model',
        parts: [{ text: msg.content }]
      }));
      await dispatch(generateAIResponse({ message: inputValue, history: aiHistory }));
    } catch (error) {
      console.error('Error generating AI response:', error);
      toast.error("Failed to get AI response");
    } finally {
      setIsLoading(false);
    }
  };

  if (!currentConversation) return null;

  return (
    <div className="flex-1 flex flex-col h-full bg-transparent relative">
      <div className="h-[64px] px-6 border-b border-gray-200/60 bg-white/95 backdrop-blur-xl sticky top-0 z-20 flex items-center justify-between shrink-0 shadow-sm shadow-gray-100">
        <div className="flex items-center gap-4">
          <div className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 shadow-sm
            ${isAI ? 'bg-gradient-to-br from-blue-500 to-purple-600 text-white shadow-blue-200' : 'bg-blue-700 text-white'}`}>
            {isAI ? (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            ) : (
              <span className="font-bold text-lg uppercase">{currentChatDetails.groupName?.charAt(0) || '#'}</span>
            )}
          </div>
          <div>
            <h2 className="text-[16px] font-bold text-blue-700 tracking-tight leading-tight mb-0.5">
              {currentChatDetails.groupName}
            </h2>
            <div className="flex items-center gap-1.5">
              <span className={`w-1.5 h-1.5 rounded-full ${isAI ? 'bg-green-500' : 'bg-gray-300'}`}></span>
              <p className="text-[12px] font-semibold text-gray-500">{currentChatDetails.status}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-6 sm:px-8 sm:py-8 custom-scrollbar relative flex justify-center">
        
        <div className="w-full max-w-3xl space-y-6">
          {!isAI && messages?.length > 0 && (
            <div className="flex justify-center mb-6 sticky top-2 z-10 w-full">
              <span className="px-3 py-1 bg-white/70 backdrop-blur-md border border-white/40 text-gray-500 text-[11px] font-bold uppercase tracking-widest rounded-full shadow-sm shadow-gray-200/20">
                Today
              </span>
            </div>
          )}

          {messages && messages.length > 0 ? (
          messages.map((msg, index) => {
            const isUser = msg.sender === 'user';
            
            return (
              <div key={index} className={`flex w-full ${isUser ? 'justify-end' : 'justify-start'} animate-fade-in mb-2`}>
                <div 
                  className={`relative max-w-[80%] sm:max-w-[65%] w-fit shadow-sm group transition-transform duration-200 hover:scale-[1.01]
                    ${isUser 
                      ? 'bg-[#E3F2FD] border border-[#bce0fc]/60 text-gray-900 rounded-[16px] rounded-br-[4px] shadow-blue-500/5' 
                      : 'bg-white border border-gray-200/80 text-gray-900 rounded-[16px] rounded-bl-[4px] shadow-sm shadow-gray-200/40'
                    }`}
                >
                  <div className="px-3 py-2 sm:px-3.5 sm:py-2.5 flex flex-col justify-between h-full">
                    <p className="text-[14.5px] sm:text-[15px] leading-[1.3] whitespace-pre-wrap break-words font-medium mb-0.5 text-gray-900">{msg.content}</p>
                    
                    <div className="flex items-center gap-1 justify-end ml-2 mt-0.5">
                      <p className={`text-[9.5px] font-semibold uppercase tracking-wider select-none
                        ${isUser ? 'text-[#5EADEA]' : 'text-gray-400'}
                      `}>
                        {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </p>
                      {isUser && (
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5 text-[#5EADEA] ml-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <div className="flex flex-col items-center justify-center h-full opacity-60">
            <div className="w-16 h-16 bg-white rounded-2xl shadow-sm border border-gray-200 flex items-center justify-center text-gray-300 mb-4 transform -rotate-6">
               <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
            </div>
            <h3 className="text-gray-700 font-bold mb-1">It's quiet here</h3>
            <p className="text-gray-500 font-medium text-[14px]">Send a message to break the ice.</p>
          </div>
        )}
        
        {(isLoading || isTyping) && (
          <div className="flex w-full justify-start animate-fade-in">
             <div className="bg-white border border-gray-200/80 rounded-[18px] rounded-bl-[4px] px-4 py-3 shadow-sm shadow-gray-200/40 flex gap-2 items-center">
                <div className="w-1.5 h-1.5 bg-[#5EADEA] rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                <div className="w-1.5 h-1.5 bg-[#5EADEA] rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                <div className="w-1.5 h-1.5 bg-[#5EADEA] rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
             </div>
          </div>
        )}
        <div ref={messagesEndRef} className="h-4" />
        </div>
      </div>

      <div className="p-4 sm:px-6 sm:pb-6 sm:pt-2 bg-transparent shrink-0 relative z-10 w-full flex justify-center">
        <form onSubmit={handleSendMessage} className="flex gap-2.5 w-full max-w-3xl bg-white p-1.5 sm:p-2 rounded-2xl shadow-sm border border-gray-200/80 transition-all focus-within:shadow-[0_4px_20px_rgba(0,0,0,0.05)]">
          <button type="button" className="p-3 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-xl transition-colors shrink-0">
             <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
            </svg>
          </button>
          
          <input
            type="text"
            value={inputValue}
            onChange={(e) => {
              setInputValue(e.target.value);
              if (!isAI && currentConversation) {
                socket.emit('typing', currentConversation);
              }
            }}
            placeholder="Type your message here..."
            disabled={isLoading}
            className="flex-1 px-4 py-3 min-h-[50px] bg-transparent text-gray-900 text-[16px] focus:outline-none disabled:opacity-50 font-medium placeholder:text-gray-400 placeholder:font-normal"
          />
          
          <button
            type="submit"
            disabled={isLoading || !inputValue.trim()}
            className="w-12 h-12 flex items-center justify-center bg-blue-600 text-white rounded-xl shadow-md shadow-blue-200 hover:bg-blue-700 hover:scale-[1.02] active:scale-95 focus:outline-none transition-all disabled:opacity-50 disabled:hover:scale-100 disabled:cursor-not-allowed shrink-0"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 translate-x-0.5 -translate-y-0.5" viewBox="0 0 20 20" fill="currentColor">
              <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
            </svg>
          </button>
        </form>
      </div>
    </div>
  );
};
 
export default ChatArea;
