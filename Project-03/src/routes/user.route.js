import express from "express";

import {
    newUser,
    getUser,
    updateUser,
    getAllUser,
    deleteUser
} from "../controllers/user.controller.js";

const router = express.Router();

// Display all users
router.get("/getAllUser", getAllUser);

// Display add user form
router.get("/add", (req, res) => {
    res.render("addUser");
});

router.post("/newuser", newUser);

// Display single user
router.get("/getuser/:id", getUser);

// Update user
router.post("/updateUser/:id", updateUser);

// Delete user
router.post("/deleteUser/:id", deleteUser);

export default router;