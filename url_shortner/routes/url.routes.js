import express from "express"
import { handleGenerateNewShortURL,handleGetURL,handleGetAnalytics} from "../Controllers/url.controller.js"


const router = express.Router()

router.post('/',handleGenerateNewShortURL)
router.get("/:shortId",handleGetURL)
router.get("/analytics/:shortId",handleGetAnalytics)

export default router;