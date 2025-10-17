const express = require('express');
const Chat = require('../models/Chat');
const ChatMessage = require('../models/ChatMessage');
const { Op } = require('sequelize');
const User = require('../models/User');
const { authenticate } = require('../middlewares/authMiddleware');
const router = express.Router();

// Create or get existing chat
router.post('/chats', async (req, res) => {
  const { buyerId, sellerId, postId } = req.body;
  let chat = await Chat.findOne({ where: { buyerId, sellerId, postId } });
  if (!chat) {
    chat = await Chat.create({ buyerId, sellerId, postId });
  }
  res.json(chat);
});

// Get chat messages
router.get('/chats/:chatId/messages',authenticate, async (req, res) => {
  const chatId = req.params.chatId;
  const userId = req.user.id; // from authenticate middleware

     const chat = await Chat.findOne({
    where: {
      id: chatId,
      [Op.or]: [{ buyerId: userId }, { sellerId: userId }],
    },
  });

  if (!chat) {
    return res.status(403).json({ message: 'Access denied: Not part of this chat' });
  }

  // Get both participants info (buyer & seller)
  const participants = await User.findAll({
    where: { id: [chat.buyerId, chat.sellerId] },
    attributes: ['id', 'first_name', 'last_name', 'email', 'profile_image'],
  });
 const messages = await ChatMessage.findAll({
    where: { chatId },
    attributes: ['id', 'chatId', 'senderId', 'message', 'createdAt'],
    order: [['createdAt', 'ASC']],
    raw: true,
  });
  const url = process.env.SERVER_URL ?? "http://localhost:5000";
   const formattedParticipants = participants.map((u) => {
    const json = u.toJSON();
    json.profile_image = json.profile_image ? `${url}${json.profile_image}` : null;
    return json;
  });
  res.json({participants:formattedParticipants,messages});
});

// ✅ Recent chats (within last 15 days)
router.get('/user-chats', authenticate, async (req, res) => {
  try {
    const userId = req.user.id;
    const fifteenDaysAgo = new Date();
    fifteenDaysAgo.setDate(fifteenDaysAgo.getDate() - 15);

     const chats = await Chat.findAll({
      where: {
        [Op.or]: [
          { sellerId: userId },
          { buyerId: userId }
        ],
        createdAt: { [Op.gte]: fifteenDaysAgo }
      },
      include: [
        { model: User, as: 'buyer', attributes: ['id', 'first_name', 'last_name', 'email','profile_image'] },
        { model: User, as: 'seller', attributes: ['id', 'first_name', 'last_name', 'email','profile_image'] },
        {
          model: ChatMessage,
          as: 'messages',
          limit: 1,
          order: [['createdAt', 'DESC']], // last message only
          include: [
            { model: User, as: 'sender', attributes: ['id', 'first_name', 'last_name','profile_image'] }
          ]
        }
      ],
      order: [['createdAt', 'DESC']]
    });
     const url = process.env.SERVER_URL ?? "http://localhost:5000";

    // format profile_image for buyer, seller, and sender
    const formattedChats = chats.map(chat => {
      const c = chat.toJSON();

      if (c.buyer && c.buyer.profile_image) {
        c.buyer.profile_image = `${url}${c.buyer.profile_image}`;
      }
      if (c.seller && c.seller.profile_image) {
        c.seller.profile_image = `${url}${c.seller.profile_image}`;
      }
      if (c.messages && c.messages.length > 0 && c.messages[0].sender) {
        if (c.messages[0].sender.profile_image) {
          c.messages[0].sender.profile_image = `${url}${c.messages[0].sender.profile_image}`;
        }
      }

      return c;
    });
    res.json(formattedChats);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ✅ Older chats (more than 15 days old)
router.get('/user-chats/older', authenticate, async (req, res) => {
  try {
    const userId = req.user.id;
    const fifteenDaysAgo = new Date();
    fifteenDaysAgo.setDate(fifteenDaysAgo.getDate() - 15);

     const chats = await Chat.findAll({
      where: {
        [Op.or]: [
          { sellerId: userId },
          { buyerId: userId }
        ],
        createdAt: { [Op.lt]: fifteenDaysAgo }
      },
      include: [
        { model: User, as: 'buyer', attributes: ['id', 'first_name', 'last_name', 'email','profile_image'] },
        { model: User, as: 'seller', attributes: ['id', 'first_name', 'last_name', 'email','profile_image'] },
        {
          model: ChatMessage,
          as: 'messages',
          limit: 1,
          order: [['createdAt', 'DESC']], // last message only
          include: [
            { model: User, as: 'sender', attributes: ['id', 'first_name', 'last_name','profile_image'] }
          ]
        }
      ],
      order: [['createdAt', 'DESC']]
    });
  const url = process.env.SERVER_URL ?? "http://localhost:5000";

    const formattedChats = chats.map(chat => {
      const c = chat.toJSON();

      if (c.buyer && c.buyer.profile_image) {
        c.buyer.profile_image = `${url}${c.buyer.profile_image}`;
      }
      if (c.seller && c.seller.profile_image) {
        c.seller.profile_image = `${url}${c.seller.profile_image}`;
      }
      if (c.messages && c.messages.length > 0 && c.messages[0].sender) {
        if (c.messages[0].sender.profile_image) {
          c.messages[0].sender.profile_image = `${url}${c.messages[0].sender.profile_image}`;
        }
      }

      return c;
    });

    res.json(formattedChats);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;