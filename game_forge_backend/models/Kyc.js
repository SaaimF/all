const { DataTypes } = require('sequelize');
const sequelize = require('../db');
const User = require('./User');

const Kyc = sequelize.define('Kyc', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'users',
      key: 'id'
    },
    onDelete: 'CASCADE'
  },
  address: {
    type: DataTypes.STRING,
    allowNull: false
  },
  dob: {
    type: DataTypes.STRING,
    allowNull: false
  },
  documentNumber: {
    type: DataTypes.STRING,
    allowNull: false
  },
  frontImage: {
    type: DataTypes.STRING,
    allowNull: false
  },
  profileImage: {
    type: DataTypes.STRING,
    allowNull: false
  },
  backImage: {
    type: DataTypes.STRING,
    allowNull: true
  },

  // Bank Details
  accountName: {
    type: DataTypes.STRING,
    allowNull: true
  },
  accountNumber: {
    type: DataTypes.STRING,
    allowNull: true
  },
  bankName: {
    type: DataTypes.STRING,
    allowNull: true
  },
  branchCode: {
    type: DataTypes.STRING,
    allowNull: true
  },
  accountType: {
    type: DataTypes.ENUM('Savings', 'Current'),
    allowNull: true
  },  
  status: {
    type: DataTypes.ENUM('pending', 'approved', 'rejected'),
    defaultValue: 'pending'
  },
  rejectionReason: {
    type: DataTypes.TEXT,
    allowNull: true
  }
}, {
  tableName: 'kyc',
  timestamps: true
});

module.exports = Kyc;