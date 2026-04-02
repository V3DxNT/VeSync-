import React from 'react';

const ChatWelcome = () => {
  return (
    <div className="flex-1 flex flex-col items-center justify-center bg-transparent h-full relative overflow-hidden backdrop-blur-[2px]">
      
      <div className="text-center px-8 py-10 w-full max-w-md animate-fade-slide-in bg-white/70 backdrop-blur-xl rounded-3xl shadow-xl shadow-gray-200/50 border border-white">
        
        <div className="relative w-32 h-32 mx-auto mb-8 group">
          <div className="absolute inset-0 bg-blue-100 rounded-3xl rotate-6 group-hover:rotate-12 transition-transform duration-500"></div>
          <div className="absolute inset-0 bg-white rounded-3xl shadow-xl shadow-gray-200/50 flex items-center justify-center border border-gray-100 transform -rotate-3 group-hover:rotate-0 transition-transform duration-500">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-14 w-14 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />
            </svg>
          </div>
        </div>

        <h2 className="text-[28px] font-black text-blue-700 tracking-tight leading-tight">
          Welcome to <span className="bg-gradient-to-br from-blue-500 to-purple-600 bg-clip-text text-transparent">VeSync</span>
        </h2>
        <p className="mt-4 text-[16px] text-gray-500 font-medium leading-relaxed">
          Select an existing conversation from the sidebar or start a new chat to begin messaging seamlessly.
        </p>

        <button className="mt-10 px-8 py-3.5 bg-white border border-gray-200 text-gray-700 text-[15px] font-bold rounded-2xl shadow-sm hover:shadow-md hover:bg-gray-50 active:scale-95 transition-all">
          Explore App
        </button>
      </div>
    </div>
  );
};

export default ChatWelcome;