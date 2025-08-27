const express = require ('express')
const { register, login } = require('../controllers/authController')
const router = express.Router();

// Route for user Registration
router.post("/register", register)
router.post("/login", login)

module.exports = router;