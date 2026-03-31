import messageService from "../services/messageService.js";

export const startConversation = async (req, res) => {
  try {
    const data = await messageService.startConversation(
      req.user._id,
      req.params.propertyId
    );
    res.json(data);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const getMyConversations = async (req, res) => {
  try {
    const data = await messageService.getMyConversations(req.user._id);
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getMessages = async (req, res) => {
  try {
    const data = await messageService.getMessages(
      req.user._id,
      req.params.conversationId
    );
    res.json(data);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const sendMessage = async (req, res) => {
  try {
    const data = await messageService.sendMessage(
      req.user._id,
      req.params.conversationId,
      req.body.content
    );
    res.status(201).json(data);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};