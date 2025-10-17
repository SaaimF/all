const { DataTypes } = require('sequelize');
const sequelize = require('../db');

const SellerGameAccount = sequelize.define('SellerGameAccount', {
  username: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true
  },
  payment_id: {
    type: DataTypes.INTEGER,
    allowNull: true,
    references: {
      model: 'payment',
      key: 'id'
    },
    onDelete: 'SET NULL'
  },
  user_id: {
    type: DataTypes.INTEGER,
    allowNull: true,
    references: {
      model: 'users',
      key: 'id'
    },
    onDelete: 'SET NULL'
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false
  }
}, {
  tableName: 'seller_game_accounts',
  timestamps: true
});

module.exports = SellerGameAccount;
