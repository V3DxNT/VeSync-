import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

const SplashScreen = () => {
  const navigate = useNavigate();
  const token = useSelector((state) => state.auth.token);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!token) {
        navigate('/login');
      } else {
        navigate('/home');
      }
    }, 2000);

    return () => {
      clearTimeout(timer);
    };
  }, [token, navigate]);

  return (
    <div className="h-[100dvh] flex items-center justify-center bg-white sm:bg-[#F4F4F5]">
      <div className="text-center animate-pulse px-4">
        <h1 className="text-5xl sm:text-6xl font-bold tracking-tight mb-4 text-blue-700">
          VeSync
        </h1>
        <p className="text-sm sm:text-base tracking-widest uppercase font-semibold text-[#5EADEA]" style={{letterSpacing: '0.15em'}}>
          Chat with AI, Powered by Intelligence
        </p>
      </div>
    </div>
  );
};

export default SplashScreen;
