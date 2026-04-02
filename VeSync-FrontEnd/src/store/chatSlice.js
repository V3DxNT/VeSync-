import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../api/axios';

export const AI_CHAT_ID = 'ai-assistant';

const initialState = {
  conversations: [],
  allUsers: [],
  currentConversation: null,
  messages: [],
  status: 'idle',
};

export const fetchConversations = createAsyncThunk('chat/fetchConversations', async () => {
  const response = await api.get('/home/'); 
  return response.data?.convo || [];
});

export const fetchAllUsers = createAsyncThunk('chat/fetchAllUsers', async () => {
  const response = await api.get('/chat/users/available');
  return response.data.users;
});

export const createConversation = createAsyncThunk('chat/createConversation', async (participantId, { dispatch }) => {
  const response = await api.post('/chat/create', { participantId });
  dispatch(fetchConversations()); 
  return response.data.convo;
});

export const fetchMessageHistory = createAsyncThunk('chat/fetchHistory', async (conversationId, { getState }) => {
  const response = await api.get(`/chat/history/${conversationId}`);
  const currentUserId = getState().auth?.user?._id;
  const normalized = response.data.chats.map(chat => ({
    _id: chat._id,
    content: chat.text,
    sender: chat.senderId?._id === currentUserId ? 'user' : 'other',
    timestamp: chat.createdAt,
  }));
  return { conversationId, messages: normalized };
});

export const generateAIResponse = createAsyncThunk('chat/generateAIResponse', async ({ message, history }, { dispatch }) => {
  const response = await api.post('/ai', { message, history });
  
  const botMessage = {
    content: response.data.text,
    sender: 'bot',
    timestamp: new Date().toISOString(),
  };
  
  dispatch(chatSlice.actions.addMessage(botMessage));
  return response.data;
});

const chatSlice = createSlice({
  name: 'chat',
  initialState,
  reducers: {
    setCurrentConversation: (state, action) => { state.currentConversation = action.payload; },
    clearMessages: (state) => { state.messages = []; },
    addMessage: (state, action) => { state.messages.push(action.payload); }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchConversations.fulfilled, (state, action) => { state.conversations = action.payload; })
      .addCase(fetchAllUsers.fulfilled, (state, action) => { state.allUsers = action.payload; })
      .addCase(fetchMessageHistory.fulfilled, (state, action) => {
        state.messages = action.payload.messages;
        state.currentConversation = action.payload.conversationId;
      });
  },
});

export const { setCurrentConversation, clearMessages, addMessage } = chatSlice.actions;
export default chatSlice.reducer;