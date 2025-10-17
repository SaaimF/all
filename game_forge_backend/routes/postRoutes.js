const express = require('express');
const multer = require('multer');
const path = require('path');
const { authenticate, authorizeRoles } = require('../middlewares/authMiddleware');
const { createPost, updatePostStatus, getPostById, getAllPosts, getCompletedPosts, getPostsNeedingCompletion, getAllUserPosts, getRelatedPostsByUserId, deletePost, getAllPostsBack } = require('../controllers/postController');
const router = express.Router();
const MAX_SIZE_MB = 134;
const MAX_SIZE_BYTES = MAX_SIZE_MB * 1024 * 1024;

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    const isImage = file.mimetype.startsWith('image/');
    const folder = isImage ? 'uploads/post_images/' : 'uploads/post_videos/';
    cb(null, folder);
  },
  filename: function (req, file, cb) {
    const ext = path.extname(file.originalname);
    const name = Date.now() + '-' + Math.round(Math.random() * 1E9) + ext;
    cb(null, name);
  }
});

const validTypes = ['image/jpeg', 'image/png', 'video/mp4', 'video/quicktime'];

const upload = multer({
  storage,
  limits: { fileSize: MAX_SIZE_BYTES },
  fileFilter: (req, file, cb) => {
    if (!validTypes.includes(file.mimetype)) {
      return cb(new Error('Only JPEG, PNG, MP4, or MOV files are allowed.'));
    }
    cb(null, true);
  }
});
// Multer wrapper with error handling
const uploadMiddleware = (req, res, next) => {
  const uploader = upload.array('media', 5); // field name is 'media'

  uploader(req, res, (err) => {
    if (err instanceof multer.MulterError) {
      // Specific multer error for too many files
      if (err.code === 'LIMIT_UNEXPECTED_FILE') {
        return res.status(400).json({ message: 'Too many files. Maximum 5 allowed.' });
      }
      return res.status(400).json({ message: err.message });
    } else if (err) {
      return res.status(500).json({ message: 'File upload error', error: err.message });
    }
    next();
  });
};

router.post('/post',authenticate,  authorizeRoles('seller'),uploadMiddleware,createPost);
router.get(
  '/post/:id',authenticate,getPostById
);
router.get('/posts', getAllPosts);
router.get('/posts-back', getAllPostsBack);
router.get('/user-posts',authenticate, getAllUserPosts);
router.put('/post/:id',authenticate,  authorizeRoles('admin'),updatePostStatus);
router.delete('/post/:id',authenticate,deletePost);
router.get('/posts/related/:userId', getRelatedPostsByUserId);

// Post completion routes
router.get('/completed-posts', getCompletedPosts);
router.get('/posts-needing-completion', authenticate, authorizeRoles('admin'), getPostsNeedingCompletion);

module.exports = router;