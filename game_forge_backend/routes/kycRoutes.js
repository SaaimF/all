const express = require('express');
const multer = require('multer');
const { authenticate, authorizeRoles } = require('../middlewares/authMiddleware');
const {
  submitKyc,
  adminUpdateKycStatus,
  getAllKyc,
  getKycById,
  getAllKycApp,
  getAllKycDec,
  getAllKycPen
} = require('../controllers/kycController');

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/kyc/');
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname);
  }
});

const upload = multer({ storage });
const router = express.Router();

router.post(
  '/kyc',
  upload.fields([
    { name: 'frontImage', maxCount: 1 },
    { name: 'backImage', maxCount: 1 },
    { name: 'profileImage', maxCount: 1 },
  ]),
  authenticate,
  submitKyc
);
router.put('/admin/kyc/:id', authenticate, authorizeRoles('admin'), adminUpdateKycStatus);
router.get('/kyc', authenticate, authorizeRoles('admin'), getAllKyc);
router.get('/kyc-approved', authenticate, authorizeRoles('admin'), getAllKycApp);
router.get('/kyc-declined', authenticate, authorizeRoles('admin'), getAllKycDec);
router.get('/kyc-pending', authenticate, authorizeRoles('admin'), getAllKycPen);
router.get('/kyc/:id', authenticate,authorizeRoles('admin'), getKycById);

module.exports = router;