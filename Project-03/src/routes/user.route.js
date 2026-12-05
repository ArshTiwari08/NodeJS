import express from "express"
import { newUser,getUser,updateUser,deleteUser } from "../controllers/user.controller.js";

const router = express.Router();

router.post("/newuser", newUser);
router.get("/getuser/:id", getUser);
router.patch("/updateUser/:id",updateUser);
router.delete("/deleteUser/:id",deleteUser)
export default router;