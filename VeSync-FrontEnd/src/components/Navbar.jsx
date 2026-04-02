import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { logoutUser } from '../store/authSlice';

const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);

  const handleLogout = async () => {
    await dispatch(logoutUser());
    navigate('/login');
  };

  return (
    <div className="shadow-md" style={{backgroundColor: '#F7F3FF', borderBottom: '1px solid #A0E7E5'}}>
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold" style={{color: '#FFD670'}}>VeSync</h1>
        
        <div className="flex items-center gap-4">
          {user && (
            <>
              <span style={{color: '#2E2E2E'}}>Welcome, {user.name}</span>
              <button
                onClick={handleLogout}
                className="px-4 py-2 rounded-lg transition" style={{backgroundColor: '#FFB6B9', color: '#2E2E2E', fontWeight: '500'}}
                onMouseEnter={(e) => e.target.style.backgroundColor = '#FF9BA2'}
                onMouseLeave={(e) => e.target.style.backgroundColor = '#FFB6B9'}
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
