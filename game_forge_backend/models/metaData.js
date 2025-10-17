const { DataTypes } = require('sequelize');
const sequelize = require('../db');

const metaData = sequelize.define('metaData', {
    key: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    value: {
      type: DataTypes.TEXT,
    },
}, {
  tableName: 'meta_data',
  timestamps: true
});


module.exports = metaData;