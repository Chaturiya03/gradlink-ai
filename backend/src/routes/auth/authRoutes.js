const express = require('express');
const {
  registerStudent,
  loginStudent,
  getProfile,
  updateProfile
} = require('../../controllers/auth/authController');
const { protect, studentOnly } = require('../../middleware/authMiddleware');

const router = express.Router();

router.post('/register', registerStudent);
router.post('/login', loginStudent);
router
  .route('/profile')
  .get(protect, studentOnly, getProfile)
  .put(protect, studentOnly, updateProfile);

module.exports = router;
