const Role = require('./Role.js');
const Module = require('./Module.js');
const RoleModule = require('./RoleModule.js');
const User = require('./User.js');
const UserRole = require('./UserRole.js');
const Review = require('./Review.js');
const Post = require('./Post.js');
const Category = require('./Category.js');
const Kyc = require('./Kyc.js');
const Payment = require('./payment.js');
const SellerGameAccount = require('./SellerGameAccount.js');
const Dispute = require('./Dispute');
const DisputeChat = require('./DisputeChat');
const RefreshToken = require('./RefreshToken.js');
const WalletTransaction = require('./WalletTransaction.js');
const Chat = require('./Chat.js');
const ChatMessage = require('./ChatMessage.js');

function initAssociations() {  
   // Many-to-Many: User <-> Role
  User.belongsToMany(Role, { through: UserRole, as: 'roles', foreignKey: 'user_id', onDelete: 'CASCADE'  });
  Role.belongsToMany(User, { through: UserRole, as: 'users', foreignKey: 'role_id' });
  Review.belongsTo(User, { as: "reviewer", foreignKey: "reviewer_id" });
  Review.belongsTo(User, { as: "reviewed", foreignKey: "reviewed_id" });
  User.hasMany(Review, { as: 'reviewed', foreignKey: 'reviewed_id' , onDelete: 'CASCADE' });
  WalletTransaction.belongsTo(User, { foreignKey: "user_id", as: "User" });
  WalletTransaction.belongsTo(User, { foreignKey: "transferred_by", as: "TransferredBy" });

  // Many-to-Many: Role <-> Module
  Role.belongsToMany(Module, { through: RoleModule, as: 'modules', foreignKey: 'role_id' });
  Module.belongsToMany(Role, { through: RoleModule, as: 'roles', foreignKey: 'module_id' });  
  Post.belongsTo(Category, { foreignKey: 'category_id' });
  Post.belongsTo(User, { foreignKey: 'user_id' });
  Category.hasMany(Post, { foreignKey: 'category_id' });
  // kyc associations 
  Kyc.belongsTo(User, { foreignKey: 'userId', as: 'user' });
  User.hasOne(Kyc, { foreignKey: 'userId', as: 'kyc'  });
  // models/Post.js
  Post.hasMany(Payment, {  foreignKey: "post_id",  as: "payments",});
  // models/User.js
  // User.hasMany(Payment, {  foreignKey: "user_id",    as: "payments", onDelete: 'CASCADE' });
  User.hasMany(Payment, {  foreignKey: "user_id",    as: "payments" });
  // payment associations 
  Payment.belongsTo(User, { foreignKey: 'user_id', as: 'user' });
  Payment.belongsTo(Post, { foreignKey: 'post_id', as: 'post' });
  Payment.hasOne(Dispute, { foreignKey: 'paymentId', as: 'dispute' });


  // game acc associations 
  SellerGameAccount.belongsTo(User, { foreignKey: 'user_id', as: 'user' });
  SellerGameAccount.belongsTo(Payment, { foreignKey: 'payment_id', as: 'payment' });

  // User.hasMany(Dispute, { foreignKey: 'buyerId', as: 'buyerDisputes' , onDelete: 'CASCADE' });
  // User.hasMany(Dispute, { foreignKey: 'sellerId', as: 'sellerDisputes', onDelete: 'CASCADE'  });
  // User.hasMany(Dispute, { foreignKey: 'buyerId', as: 'buyerDisputes'  });
  // User.hasMany(Dispute, { foreignKey: 'sellerId', as: 'sellerDisputes'  });
  Dispute.belongsTo(User, { foreignKey: 'buyerId', as: 'buyer' });
  Dispute.belongsTo(User, { foreignKey: 'sellerId', as: 'seller' });
  Dispute.belongsTo(Payment, { foreignKey: 'paymentId', as: 'payment' });

  Post.hasMany(Dispute, { foreignKey: 'postId' });
  Dispute.belongsTo(Post, { foreignKey: 'postId' });

  Dispute.hasMany(DisputeChat, { foreignKey: 'disputeId' });
  DisputeChat.belongsTo(Dispute, { foreignKey: 'disputeId' });
  DisputeChat.belongsTo(User, { foreignKey: 'senderId', as: 'sender' });

  // RefreshToken associations
  User.hasMany(RefreshToken, { foreignKey: 'userId', as: 'refreshTokens', onDelete: 'CASCADE'  });
  RefreshToken.belongsTo(User, { foreignKey: 'userId', as: 'user' });
  // Chat associations
  // User.hasMany(Chat, { as: 'buyerChats', foreignKey: 'buyerId' });
  // User.hasMany(Chat, { as: 'sellerChats', foreignKey: 'sellerId' });
  User.hasMany(Chat, { as: 'buyerChats', foreignKey: 'buyerId', onDelete: 'CASCADE' });
  User.hasMany(Chat, { as: 'sellerChats', foreignKey: 'sellerId', onDelete: 'CASCADE' });
  Chat.belongsTo(User, { as: 'buyer', foreignKey: 'buyerId' });
  Chat.belongsTo(User, { as: 'seller', foreignKey: 'sellerId' });
  Chat.hasMany(ChatMessage, { foreignKey: 'chatId', as: 'messages' });

  // ChatMessage associations
  ChatMessage.belongsTo(Chat, { foreignKey: 'chatId' });
  ChatMessage.belongsTo(User, { as: 'sender', foreignKey: 'senderId' });

}

module.exports = initAssociations;