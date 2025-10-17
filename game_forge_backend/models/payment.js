const { DataTypes } = require('sequelize');
const sequelize = require('../db');

const Payment = sequelize.define('Payment', {
    image: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    status: {
      type: DataTypes.ENUM("pending", "approved", "declined", "dispute","completed"),
      allowNull: false,
      defaultValue: "pending",
    },
  amount: DataTypes.FLOAT,
  user_id: {
    type: DataTypes.INTEGER,
    allowNull: true,
    references: {
      model: 'users',
      key: 'id'
    },
    onDelete: 'SET NULL'
  },
  rejection_reason: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  post_id: {
    type: DataTypes.INTEGER,
    allowNull: true,
    references: {
      model: 'posts',
      key: 'id'
    },
    onDelete: 'SET NULL'
  }
}, {
  tableName: 'payment',
   paranoid: true, 
  timestamps: true
});


module.exports = Payment;