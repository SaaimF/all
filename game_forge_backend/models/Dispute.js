const { DataTypes } = require('sequelize');
const sequelize = require('../db');

const Dispute = sequelize.define('Dispute', {
  buyerId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  sellerId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  paymentId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  postId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  reason: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  status: {
    type: DataTypes.ENUM('open', 'in_progress', 'resolved', 'rejected', 'expired'),
    defaultValue: 'open',
  },
  resolution: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  image: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  transc_image: {
    type: DataTypes.STRING,
    allowNull: true,
  },
}, {
  timestamps: true,
});

// Instance method to check if dispute is expired (10 hours)
Dispute.prototype.isExpired = function() {
  const tenHoursInMs = 10 * 60 * 60 * 1000; // 10 hours in milliseconds
  const createdAt = new Date(this.createdAt);
  const now = new Date();
  return (now - createdAt) > tenHoursInMs;
};

// Instance method to get time remaining
Dispute.prototype.getTimeRemaining = function() {
  const tenHoursInMs = 10 * 60 * 60 * 1000;
  const createdAt = new Date(this.createdAt);
  const now = new Date();
  const timeElapsed = now - createdAt;
  const timeRemaining = tenHoursInMs - timeElapsed;
  
  if (timeRemaining <= 0) return 0;
  
  return Math.floor(timeRemaining / (1000 * 60)); // Return minutes remaining
};

module.exports = Dispute;
