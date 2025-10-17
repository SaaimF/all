const { DataTypes } = require('sequelize');
const sequelize = require('../db');

const WalletTransaction = sequelize.define('WalletTransaction', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  user_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'users',
      key: 'id'
    },
    onDelete: 'CASCADE'
  },
  transferred_by: {
    type: DataTypes.INTEGER,
    allowNull: true,
    comment: 'User ID who made the transfer'
  },
  payment_id: {
    type: DataTypes.INTEGER,
    allowNull: true,
    comment: 'Related payment record ID'
  },
  type: {
    type: DataTypes.ENUM('payment_received', 'withdrawal', 'refund', 'bonus', 'fee'),
    allowNull: false,
    defaultValue: 'payment_received'
  },
  amount: {
    type: DataTypes.FLOAT,
    allowNull: false
  },
  balance_before: {
    type: DataTypes.FLOAT,
    allowNull: false
  },
  balance_after: {
    type: DataTypes.FLOAT,
    allowNull: false
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  reference_id: {
    type: DataTypes.INTEGER,
    allowNull: true,
    comment: 'ID of related payment, withdrawal, etc.'
  },
  reference_type: {
    type: DataTypes.STRING,
    allowNull: true,
    comment: 'Type of reference: payment, withdrawal, etc.'
  },
  status: {
    type: DataTypes.ENUM('completed', 'pending', 'failed'),
    allowNull: false,
    defaultValue: 'completed'
  }
}, {
  tableName: 'wallet_transactions',
  timestamps: true,
  indexes: [
    {
      fields: ['user_id']
    },
    {
      fields: ['type']
    },
    {
      fields: ['createdAt']
    }
  ]
});

module.exports = WalletTransaction;
