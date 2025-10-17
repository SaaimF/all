const { DataTypes } = require('sequelize');
const sequelize = require('../db.js');

const Chat = sequelize.define('Chat', {
  buyerId: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  sellerId: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  postId: {
    type: DataTypes.INTEGER,
    allowNull: false
  }
}, {
  tableName: 'chats',
  timestamps: true
});

module.exports = Chat;