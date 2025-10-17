const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const RefreshToken = require('../models/RefreshToken');

// Generate a secure random refresh token
const generateRefreshToken = () => {
  return crypto.randomBytes(64).toString('hex');
};

// Create and store a refresh token for a user
const createRefreshToken = async (userId) => {
  const token = generateRefreshToken();
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 7 days

  const refreshToken = await RefreshToken.create({
    token,
    userId,
    expiresAt,
  });

  return refreshToken;
};

// Verify and validate a refresh token
const verifyRefreshToken = async (token) => {
  try {
    const refreshToken = await RefreshToken.findOne({
      where: {
        token,
        isRevoked: false,
        expiresAt: {
          [require('sequelize').Op.gt]: new Date(),
        },
      },
      include: [
        {
          model: require('../models/User'),
          as: 'user',
          attributes: ['id', 'email', 'first_name', 'last_name'],
        },
      ],
    });

    if (!refreshToken) {
      return null;
    }

    return refreshToken;
  } catch (error) {
    console.error('Error verifying refresh token:', error);
    return null;
  }
};

// Revoke a refresh token
const revokeRefreshToken = async (token) => {
  try {
    const refreshToken = await RefreshToken.findOne({
      where: { token },
    });

    if (refreshToken) {
      refreshToken.isRevoked = true;
      await refreshToken.save();
    }

    return true;
  } catch (error) {
    console.error('Error revoking refresh token:', error);
    return false;
  }
};

// Revoke all refresh tokens for a user
const revokeAllUserTokens = async (userId) => {
  try {
    await RefreshToken.update(
      { isRevoked: true },
      { where: { userId } }
    );
    return true;
  } catch (error) {
    console.error('Error revoking all user tokens:', error);
    return false;
  }
};

// Clean up expired refresh tokens
const cleanupExpiredTokens = async () => {
  try {
    await RefreshToken.destroy({
      where: {
        expiresAt: {
          [require('sequelize').Op.lt]: new Date(),
        },
      },
    });
  } catch (error) {
    console.error('Error cleaning up expired tokens:', error);
  }
};

module.exports = {
  generateRefreshToken,
  createRefreshToken,
  verifyRefreshToken,
  revokeRefreshToken,
  revokeAllUserTokens,
  cleanupExpiredTokens,
};
