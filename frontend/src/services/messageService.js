import api from "../api/axios";

export const startConversation = (propertyId) =>
  api.post(`/messages/start/${propertyId}`);

export const getMyConversations = () =>
  api.get("/messages");

export const getMessages = (conversationId) =>
  api.get(`/messages/${conversationId}`);

export const sendMessage = (conversationId, content) =>
  api.post(`/messages/${conversationId}`, { content });