const { DataTypes } = require('sequelize');
const sequelize = require('../db');

const Post = sequelize.define('Post', {
    title: DataTypes.STRING,
    location: DataTypes.STRING,
    description: DataTypes.TEXT,
    price: DataTypes.FLOAT,
    sale_price: DataTypes.FLOAT,
    on_sale: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    images: {
      type: DataTypes.JSON, // store array of image filenames
    },
    videos: {
      type: DataTypes.JSON, // store array of image filenames
    },
    category_id: {
    type: DataTypes.INTEGER,
    allowNull: true,
    references: {
      model: 'categories',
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
  status: {
    type: DataTypes.ENUM('pending', 'active','rejected','completed'),
    allowNull: true,
    defaultValue: 'pending'
  },
  rejection_reason:{
    type:DataTypes.TEXT,
    allowNull: true,
  },
}, {
  tableName: 'posts',
  timestamps: true,  
  paranoid: true, // enable soft delete
  deletedAt: 'deletedAt'
});

module.exports = Post;