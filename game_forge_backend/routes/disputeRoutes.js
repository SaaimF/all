const express = require('express');
const router = express.Router();
const disputeController = require('../controllers/disputeController');
const { authorizeRoles,authenticate } = require('../middlewares/authMiddleware');
const multer = require('multer');

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/dispute/');
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname);
  }
});

const upload = multer({ storage });

// Create a new dispute
router.post('/dispute',upload.fields([
    { name: 'image', maxCount: 1 },    
  ]), disputeController.createDispute);

// Get all disputes (optionally filter by user/role)
router.get('/dispute',authenticate,authorizeRoles('admin'), disputeController.getDisputes);

// Get a single dispute by ID
router.get('/dispute/:id',authenticate, disputeController.getDisputeById);

// Update dispute status or resolution
router.put('/dispute/:id',authenticate,authorizeRoles('admin'), disputeController.updateDispute);

// Dispute chat routes
// router.post('/:id/chat', disputeController.sendMessage);
router.get('/dispute/:id/chat', disputeController.getMessages);

// Admin resolve dispute
router.post('/dispute/:disputeId/resolve',upload.fields([
    { name: 'transc_image', maxCount: 1 },    
  ]),authenticate,authorizeRoles('admin'), disputeController.resolveDispute);

module.exports = router;