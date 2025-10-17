const { DataTypes } = require('sequelize');
const sequelize = require('../db');

const DisputeChat = sequelize.define('DisputeChat', {
  disputeId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  senderId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  message: {
    type: DataTypes.STRING(1000),
    allowNull: false,
  },
  image: {
  type: DataTypes.TEXT,  // (or STRING if you're storing a filename)
  allowNull: true,
},
}, {
  timestamps: true,
});

module.exports = DisputeChat;
