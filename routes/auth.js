const express = require('express');
const router = express.Router();
const { register, login, profile, updateProfile } = require('../controllers/authController');
const verifyToken = require('../middleware/authMiddleware');

router.post('/register', register);
router.post('/login', login);
// ✅ Route protégée
router.get('/profile', verifyToken, profile)
// Route protégée pour modifier profil
router.put('/profile', verifyToken, updateProfile);

module.exports = router;
