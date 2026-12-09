import express from "express";

import {
    handleUserSignup,
    handleUserLogin,
    handleUserLogout
} from "../Controllers/user.controller.js";

const router = express.Router();

// Home Page
router.get("/", (req, res) => {
    res.render("home");
});

// Signup Page
router.get("/signup", (req, res) => {
    res.render("signup", { error: null });
});

// Signup Form Submission
router.post("/signup", handleUserSignup);

// Login Page
router.get("/login", (req, res) => {
    res.render("/user/login", { error: null });
});

// Login Form Submission
router.post("/login", handleUserLogin);

// Logout
router.get("/logout", handleUserLogout);

export default router;