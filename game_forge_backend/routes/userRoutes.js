const express = require("express");
const router = express.Router();
const { authenticate, authorizeRoles } = require('../middlewares/authMiddleware');
const {
  signUp,
  verifyOtpAndRegister,
  login,
  updateProfile,
  changePassword,
  getUsersByRole,
  getUserById,
  getUserByIdBack,
  refreshToken,
  deleteUser,
  logout,
  logoutAll,
  getWalletBalance,
  getAllPaymentsStats,
  getMonthSales,
  getUserByIdWithRew,
  userStatusUpd
} = require("../controllers/userController");
const multer = require("multer");

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/users/');
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname);
  }
});

const upload = multer({ storage });

router.post("/signup", signUp);
router.post("/login", login);
router.post("/verify-otp", verifyOtpAndRegister);
router.put("/profile",  upload.fields([
    { name: 'profile_image', maxCount: 1 },    
  ]), authenticate, updateProfile);
router.put("/profile-back",  upload.fields([
    { name: 'profile_image', maxCount: 1 },    
  ]), authenticate,authorizeRoles('admin'), updateProfile);
router.put("/change-password", authenticate, changePassword);
router.put("/user-status", authenticate,authorizeRoles('admin'), userStatusUpd);
router.get('/users', authenticate, authorizeRoles('admin'), getUsersByRole);
router.get('/user', authenticate, getUserById);
router.get('/user/:userId', authenticate, getUserByIdWithRew);
router.get('/user-back/:id', authenticate,authorizeRoles('admin'), getUserByIdBack);
router.delete('/user/:userId', authenticate,authorizeRoles('admin'), deleteUser);

// Refresh token routes
router.post('/refresh-token', refreshToken);
router.post('/logout', logout);
router.post('/logout-all', authenticate, logoutAll);

// Wallet routes
router.get('/wallet', authenticate, getWalletBalance);
router.get('/dashboard', authenticate,authorizeRoles('admin'), getMonthSales);

module.exports = router;