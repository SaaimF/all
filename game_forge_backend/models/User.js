const { DataTypes, Model } = require('sequelize');
const bcrypt = require('bcrypt');
const sequelize = require('../db.js');
class User extends Model {
}

User.init(
  {
    first_name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    last_name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    phone: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    profile_image: {
      type: DataTypes.STRING,
      allowNull: true
    },
    address: {
      type: DataTypes.STRING,
      allowNull: true
    },
    present_addrs: {
      type: DataTypes.STRING,
      allowNull: true
    },
    country: {
      type: DataTypes.STRING,
      allowNull: true
    },
    postal_code: {
      type: DataTypes.STRING,
      allowNull: true
    },
    city: {
      type: DataTypes.STRING,
      allowNull: true
    },
    password: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    status: {
    type: DataTypes.ENUM( 'pending', 'approved','blocked'),
    allowNull: false,
    defaultValue:'pending'
  },
  wallet: {
    type: DataTypes.FLOAT,
    allowNull: false,
    defaultValue: 0.0
  }
  },
  {
    sequelize,
    modelName: 'User',
    tableName: 'users', // Specify the table name
    timestamps: true, // Automatically adds `createdAt` and `updatedAt`
  }
);

// Hash password before saving
User.addHook('beforeSave', async (user) => {
   if (user.changed('password') && user.password) {
    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(user.password, salt);
  }
});

module.exports = User;