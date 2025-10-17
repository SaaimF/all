const express= require("express");
const dotenv= require("dotenv");
const squelize = require("./db.js");
const cors = require('cors');
const userRoutes = require("./routes/userRoutes.js");
const kycRoutes = require("./routes/kycRoutes.js");
const chatRoutes = require("./routes/chatRoutes.js");
const supportRoutes = require("./routes/supportRoutes.js");
const reviewRoutes = require("./routes/reviewRoutes.js");
const categoryRoutes = require("./routes/categoryRoutes.js");
const paymentRoutes = require("./routes/paymentRoutes.js");
const metaDataRoutes = require("./routes/metaDataRoutes.js");
const postRoutes = require("./routes/postRoutes.js");
const initAssociations = require("./models/associations.js");
const sellerGameAccountRoutes = require("./routes/sellerGameAccountRoutes.js");
const disputeRoutes = require("./routes/disputeRoutes.js");
const http = require('http');
const { Server } = require('socket.io');
const Dispute = require('./models/Dispute');
const DisputeChat = require('./models/DisputeChat');
const Chat = require("./models/Chat.js");
const ChatMessage = require("./models/ChatMessage.js");

const app = express();
dotenv.config();
initAssociations();

// CORS middleware
app.use(cors({
  origin: '*',
  credentials: true
}));

app.use(express.json());
app.use('/uploads', express.static('uploads'));
// apis 
app.use("/api",metaDataRoutes);
app.use("/api",userRoutes);
app.use("/api",kycRoutes);
app.use("/api",supportRoutes);
app.use("/api",reviewRoutes);
app.use("/api",categoryRoutes);
app.use("/api",postRoutes);
app.use("/api",paymentRoutes);
app.use("/api", sellerGameAccountRoutes);
app.use("/api", disputeRoutes);
app.use("/api", chatRoutes);

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: 'http://localhost:3000',
    methods: ['GET', 'POST']
  }
});

// Socket.IO logic will be added here

io.on('connection', (socket) => {
  // Join a dispute chat room
  socket.on('joinDispute', async ({ disputeId, userId }) => {
    const dispute = await Dispute.findByPk(disputeId);
    if (!dispute) return socket.emit('error', 'Dispute not found');
    if (![dispute.buyerId, dispute.sellerId].includes(userId)) {
      return socket.emit('error', 'Not authorized for this dispute');
    }
    
    // Check if dispute is expired
    if (dispute.isExpired()) {
      if (dispute.status !== 'expired') {
        dispute.status = 'expired';
        await dispute.save();
      }
      return socket.emit('error', 'Dispute has expired (10 hours limit)');
    }
    
    if (!['open', 'in_progress'].includes(dispute.status)) {
      return socket.emit('error', 'Chat not allowed for this dispute');
    }
    socket.join(`dispute_${disputeId}`);
    socket.emit('joinedDispute', disputeId);
  });

  // Send a message in a dispute chat
socket.on('disputeMessage', async ({ disputeId, senderId, message, image }) => {
  const dispute = await Dispute.findByPk(disputeId);
  if (!dispute) return socket.emit('error', 'Dispute not found');
  if (![dispute.buyerId, dispute.sellerId].includes(senderId)) {
    return socket.emit('error', 'Not authorized for this dispute');
  }

  // Check if dispute is expired
  if (dispute.isExpired()) {
    if (dispute.status !== 'expired') {
      dispute.status = 'expired';
      await dispute.save();
    }
    return socket.emit('error', 'Dispute has expired (10 hours limit)');
  }

  if (!['open', 'in_progress'].includes(dispute.status)) {
    return socket.emit('error', 'Chat not allowed for this dispute');
  }

  // at least text or image must be present
  if (
    (!message || typeof message !== 'string' || message.length > 1000) &&
    !image
  ) {
    return socket.emit('error', 'Invalid message or image is required');
  }

  // Persist message
  const chat = await DisputeChat.create({ disputeId, senderId, message, image });

  // Broadcast to room
  io.to(`dispute_${disputeId}`).emit('disputeMessage', {
    id: chat.id,
    disputeId,
    senderId,
    message,
    image,
    createdAt: chat.createdAt,
  });
});
   // Join buyer-seller chat
   socket.on('joinChat', async ({ chatId, userId }) => {  
    const chat = await Chat.findByPk(chatId);
    if (!chat) return socket.emit('error', 'Chat not found');

    if (![chat.buyerId, chat.sellerId].includes(userId)) {
      return socket.emit('error', 'Not authorized for this chat');
    }

    socket.join(`chat_${chatId}`);
    socket.emit('joinedChat', chatId);
  });

  // Send message in buyer-seller chat
  socket.on('chatMessage', async ({ chatId, senderId, message }) => {    
    
    const chat = await Chat.findByPk(chatId);
    if (!chat) return socket.emit('error', 'Chat not found');

    if (![chat.buyerId, chat.sellerId].includes(senderId)) {
      return socket.emit('error', 'Not authorized for this chat');
    }

    if (!message || typeof message !== 'string' || message.length > 1000) {
      return socket.emit('error', 'Invalid message');
    }
    // block emails, links and images
    const hasEmailOrLink =
      /@/.test(message) ||
      /(http|https):\/\//i.test(message) ||
      /www\./i.test(message);

    const hasImage =
      /data:image\/[a-z]+;base64,/i.test(message) ||
      /\.(jpg|jpeg|png|gif|webp)$/i.test(message);

    const hasPhoneNumber =
  /(\+?\d{2,4}[-\s]?)?(\d{3}[-\s]?\d{7,8})/.test(message);

  if (hasEmailOrLink || hasImage || hasPhoneNumber) {
    return socket.emit(
      'error',
      'Images, links, phone numbers and email addresses are not allowed'
    );
  }

    // Save message
    const chatMsg = await ChatMessage.create({ chatId, senderId, message });

    // Broadcast
    io.to(`chat_${chatId}`).emit('chatMessage', {
      id: chatMsg.id,
      chatId,
      senderId,
      message,
      createdAt: chatMsg.createdAt
    });
  });
});

(async()=>{
    try {
        squelize.authenticate();
        squelize.sync({force:false});         
    } catch (error) {
        console.error("Error connecting to the database:",error)
        process.exit(1);
    }
})();

const PORT= process.env.PORT || 5000;
server.listen(PORT,()=>( console.log("server running on http://localhost:" + PORT)));

module.exports = { app, io };