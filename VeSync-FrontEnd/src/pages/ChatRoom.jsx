import React, { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { useParams } from 'react-router-dom';
import ChatArea from '../components/ChatArea';
import { setCurrentConversation } from '../store/chatSlice';

const ChatRoom = () => {
  const { conversationId } = useParams();
  const dispatch = useDispatch();

  useEffect(() => {
    if (conversationId) {
      dispatch(setCurrentConversation(conversationId));
    }
  }, [conversationId, dispatch]);

  return <ChatArea />;
};

export default ChatRoom;
