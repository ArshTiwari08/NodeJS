import express from "express"
import { newUser,getUser,updateUser,getAllUser,deleteUser} from "../controllers/user.controller.js";

const router = express.Router();

router.post("/newuser", newUser);
router.get("/getuser/:id", getUser);
router.patch("/updateUser/:id",updateUser);
router.delete("/deleteUser/:id",deleteUser)
router.get("/getAllUser",getAllUser)
export default router;