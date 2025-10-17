const { DataTypes, Model } = require('sequelize');
const sequelize = require('../db.js');

class UserRole extends Model {
}

UserRole.init({
    id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  user_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
     references: {
      model: 'users', // Ensure table name matches actual users table
      key: 'id',
    },
  },
  role_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
     references: {
      model: 'roles', // Ensure table name matches actual roles table
      key: 'id',
    },
  }
}, {
  sequelize,
  modelName: 'UserRole',
  tableName: 'user_roles',
  timestamps: true
});

module.exports = UserRole;