const { DataTypes } = require('sequelize');
const sequelize = require('../db.js');

const Review = sequelize.define('Review', {
    rating: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: { min: 1, max: 5 },
    },
    comment: {
        type: DataTypes.STRING,
        allowNull: true,
    },
  reviewer_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'users', // Refers to the 'modules' table
      key: 'id',
    },
    onDelete: 'CASCADE',
  },
  reviewed_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'users', // Refers to the 'modules' table
      key: 'id',
    },
    onDelete: 'CASCADE',
  },
}, {
  tableName: 'reviews',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
});

module.exports = Review;