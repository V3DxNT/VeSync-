import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate, Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { fetchUserProfile } from '../store/authSlice';
import { connectSocket, disconnectSocket } from '../socket/socket';

const Home = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { isAuthenticated, token, user } = useSelector((state) => state.auth);

  useEffect(() => {
    if (!isAuthenticated || !token) {
      navigate('/login');
      return;
    }
    dispatch(fetchUserProfile());
  }, [isAuthenticated, token, navigate, dispatch]);

  useEffect(() => {
    if (user && user._id) {
       connectSocket(user._id);
    }
    return () => {
       disconnectSocket();
    };
  }, [user]);
  if (!isAuthenticated) {
    return null; 
  }

  return (
    <div className="flex h-[100dvh] w-full bg-white selection:bg-blue-100 selection:text-blue-900 overflow-hidden font-sans">
      <div className="w-full sm:w-[320px] md:w-[340px] lg:w-[380px] flex-shrink-0 border-r border-gray-200 bg-white z-20 h-full"> 
        <Sidebar />
      </div>
      <div className="flex-1 flex flex-col h-full overflow-hidden bg-[url('https://web.telegram.org/a/chat-bg-pattern-light.jpg')] bg-cover relative z-10 hidden sm:flex"> 
        <Outlet />
      </div>
    </div>
  );
};

export default Home;