const express = require('express');
const router = express.Router();
const { register, login, logout, getMe } = require("../controllers/auth.controller");
const authMiddleware = require("../middlewares/auth.middleware");

/**
 * @route POST /api/auth/register
 * @description Register a new user
 * @access Public
 */
router.post("/register", register)

/**
 * @route POST /api/auth/login
 * @description login user with email and password
 * @access Public
 */
router.post("/login", login)

/**
 * @route GET /api/auth/logout
 * @description clear token from user cookie and add the token in blacklist
 * @access public
 */
router.get("/logout", logout)

/**
 * @route GET /api/auth/get-me
 * @description get the current logged in user details
 * @access private
 */
router.get("/get-me", authMiddleware, getMe)

module.exports = router;