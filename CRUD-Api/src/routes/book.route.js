import {Router} from "express"
import { CreateBook, deleteBook, getBooks, getSingleBook, updateBook } from "../controllers/book.controller.js"

const route=Router()

route.post("/create",CreateBook)
route.get("/books",getBooks)
route.get("/book/:id",getSingleBook)
route.put("/update/:id",updateBook)
route.delete("/delete/:id",deleteBook)

export default route

