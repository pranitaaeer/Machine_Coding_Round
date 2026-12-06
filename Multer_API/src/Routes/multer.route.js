import {Router} from "express"
import upload from "../middleware/multer.middleware.js"
import { filehandler } from "../controllers/multer.controller.js"

const route=Router()

route.post("/upload",upload.single("image"),filehandler)
export default route