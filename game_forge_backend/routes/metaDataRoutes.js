const express = require('express');
const router = express.Router();
const {
  createMeta,
  updateMeta,
  deleteMeta,
  getAllMeta
} = require('../controllers/metaDataController');
const { authenticate, authorizeRoles } = require('../middlewares/authMiddleware');

router.post('/meta',authenticate, authorizeRoles('admin'),  createMeta);
router.get('/meta',authenticate, authorizeRoles('admin'),  getAllMeta);
router.put('/meta/:id',authenticate, authorizeRoles('admin'),  updateMeta);
router.delete('/meta/:id',authenticate, authorizeRoles('admin'),  deleteMeta);

module.exports = router;