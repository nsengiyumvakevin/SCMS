const express = require('express');
const router = express.Router();
const { register, login, getProfile, getAllUsers } = require('../controllers/userController');

router.post('/register', register);
router.post('/login', login);
router.get('/profile', getProfile);
router.get('/', getAllUsers); // Protect this route with auth middleware in production

module.exports = router;