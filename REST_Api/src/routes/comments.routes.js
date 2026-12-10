import {Router} from "express"
import { addcomment, getComments } from "../controllers/comments.controllers.js"

const route=Router()

route.post("/add/:postId",addcomment)
route.get("/get-comments",getComments)

export default route