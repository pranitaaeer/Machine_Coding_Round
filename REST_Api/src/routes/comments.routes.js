import {Router} from "express"
import { addcomment, getComments } from "../controllers/comments.controllers.js"

const route=Router()

route.post("/add",addcomment)
route.get("/get-comments/:postId",getComments)

export default route