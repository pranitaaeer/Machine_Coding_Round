import {Router} from "express"
import  upload  from "../middleware/multer.middleware.js"
import { createPost } from "../controllers/posts.controllers.js"

const route=Router()

route.post("/create-post",upload.single("image"),createPost)
export default route