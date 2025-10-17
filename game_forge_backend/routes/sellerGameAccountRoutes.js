const express = require('express');
const router = express.Router();
const sellerGameAccountController = require('../controllers/sellerGameAccountController');
const { authenticate, authorizeRoles } = require('../middlewares/authMiddleware');

router.post('/game-account', authenticate,  authorizeRoles('seller'),sellerGameAccountController.createAccount);
router.get('/game-accounts',authenticate,  authorizeRoles('admin'), sellerGameAccountController.getAccounts);
router.get('/game-account/:id',authenticate,authorizeRoles('admin'), sellerGameAccountController.getAccountById);
router.get('/user-game-account/:payment_id',authenticate, sellerGameAccountController.getUserAccountById);
router.put('/game-account/:id', sellerGameAccountController.updateAccount);
router.delete('/game-account/:id', sellerGameAccountController.deleteAccount);

module.exports = router;
