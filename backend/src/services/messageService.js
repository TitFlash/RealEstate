import Conversation from "../models/Conversation.js";
import Message from "../models/Message.js";
import Property from "../models/Property.js";

const startConversation = async (userId, propertyId) => {
  const property = await Property.findById(propertyId).populate(
    "createdBy",
    "name email"
  );

  if (!property) {
    throw new Error("Property not found");
  }

  if (!property.createdBy) {
    throw new Error("This property has no owner");
  }

  const sellerId = property.createdBy._id.toString();

  if (sellerId === userId.toString()) {
    throw new Error("You cannot message your own property");
  }

  let conversation = await Conversation.findOne({
    property: propertyId,
    buyer: userId,
    seller: sellerId
  })
    .populate("property")
    .populate("buyer", "name email")
    .populate("seller", "name email");

  if (!conversation) {
    conversation = await Conversation.create({
      property: propertyId,
      buyer: userId,
      seller: sellerId,
      lastMessage: "",
      lastMessageAt: new Date()
    });

    conversation = await Conversation.findById(conversation._id)
      .populate("property")
      .populate("buyer", "name email")
      .populate("seller", "name email");
  }

  return conversation;
};

const getMyConversations = async (userId) => {
  return await Conversation.find({
    $or: [{ buyer: userId }, { seller: userId }]
  })
    .populate("property")
    .populate("buyer", "name email")
    .populate("seller", "name email")
    .sort({ lastMessageAt: -1, updatedAt: -1 });
};

const getMessages = async (userId, conversationId) => {
  const conversation = await Conversation.findById(conversationId);

  if (!conversation) {
    throw new Error("Conversation not found");
  }

  const isParticipant =
    conversation.buyer.toString() === userId.toString() ||
    conversation.seller.toString() === userId.toString();

  if (!isParticipant) {
    throw new Error("Access denied");
  }

  return await Message.find({ conversation: conversationId })
    .populate("sender", "name email")
    .sort({ createdAt: 1 });
};

const sendMessage = async (userId, conversationId, content) => {
  if (!content || !content.trim()) {
    throw new Error("Message content is required");
  }

  const conversation = await Conversation.findById(conversationId);

  if (!conversation) {
    throw new Error("Conversation not found");
  }

  const isParticipant =
    conversation.buyer.toString() === userId.toString() ||
    conversation.seller.toString() === userId.toString();

  if (!isParticipant) {
    throw new Error("Access denied");
  }

  const message = await Message.create({
    conversation: conversationId,
    sender: userId,
    content: content.trim()
  });

  conversation.lastMessage = content.trim();
  conversation.lastMessageAt = new Date();
  await conversation.save();

  return await Message.findById(message._id).populate("sender", "name email");
};

export default {
  startConversation,
  getMyConversations,
  getMessages,
  sendMessage
};