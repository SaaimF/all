const { DataTypes } = require('sequelize');
const sequelize = require('../db.js');

const ChatMessage = sequelize.define('ChatMessage', {
  chatId: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  senderId: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  message: {
    type: DataTypes.TEXT,
    allowNull: false
  }
}, {
  tableName: 'chat_messages',
  timestamps: true
});

module.exports = ChatMessage;