const express = require("express");
const router = express.Router();
const paymentController = require("../controllers/paymentController");
const multer = require("multer");
const { authenticate, authorizeRoles } = require("../middlewares/authMiddleware");

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/payment/');
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname);
  }
});
const uploadMiddleware = (req, res, next) => {
  const uploader = upload.array('image', 1); // field name is 'media'

  uploader(req, res, (err) => {
    if (err instanceof multer.MulterError) {
      // Specific multer error for too many files
      if (err.code === 'LIMIT_UNEXPECTED_FILE') {
        return res.status(400).json({ message: 'Too many files. Maximum 1 allowed.' });
      }
      return res.status(400).json({ message: err.message });
    } else if (err) {
      return res.status(500).json({ message: 'File upload error', error: err.message });
    }
    next();
  });
};

const upload = multer({ storage });

router.post("/payment",uploadMiddleware,authenticate,  authorizeRoles('buyer'), paymentController.createPayment);
router.get("/payment",authenticate,  authorizeRoles('admin'), paymentController.getPayments);
router.get("/user-payment/:id",authenticate,  authorizeRoles('buyer'), paymentController.getUserPaymentById);
router.get("/seller-payment/:id",authenticate,paymentController.getSellerPaymentById);
router.get("/user-payments",authenticate,  authorizeRoles('buyer'), paymentController.getUserPayments);
router.get("/payment/:id",authenticate,  authorizeRoles('admin'), paymentController.getPaymentById);
router.put("/payment/:id", authenticate,  authorizeRoles('admin'),paymentController.updatePayment);
router.put("/user-payment/:id", authenticate, authorizeRoles('seller'), paymentController.updatePaymentByUser);
router.delete("/payment/:id", authenticate,  authorizeRoles('admin'),paymentController.deletePayment);

// Dispute payment routes
router.get("/disputed-payments", authenticate, authorizeRoles('admin'), paymentController.getDisputedPayments);
router.get("/disputed-payments/post/:postId", authenticate, authorizeRoles('admin'), paymentController.getDisputedPaymentsByPost);
router.get("/check-disputed-payments/:postId", authenticate, paymentController.checkDisputedPayments);

// Post completion routes
router.get("/post-completion-status/:postId", authenticate, paymentController.getPostCompletionStatus);

module.exports = router;