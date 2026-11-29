import { BookModal } from "../models/book.models.js";

export const CreateBook=async(req,res)=>{
    try {
        const {title,author,description,genre,publishedYear,isbn,price,availability}=req.body

        if([title,author,description,genre,isbn].some((elm)=>!elm || elm.trim()==="")){
            return res.status(400).json({message:"all fields are required"})
        }
        const alreadyExists=await BookModal.findOne({isbn})
        if(alreadyExists){
            return res.status(409).json({message:"book already created with this isbn"})
        }
       if(price && price<0){
            return res.status(400).json({message:"price should not negative"})
       }
       const InvalidYear= publishedYear > new Date().getFullYear()
       if(InvalidYear){
            return res.status(400).json({message:"plz entered valid year"})
          
       }
        const newBook=await BookModal.create({
            title,
            author,
            description,
            genre,
            publishedYear,
            isbn,
            price,
            availability
        })
        return res.status(201).json({message:"book created successfully",book:newBook})

    } catch (error) {
        console.log("err in creating book",error.message)
        return res.status(500).json({message:"err in creating book",err:error.message})
    }
}

export const getBooks=async (req,res) => {
    try {
        const page=Number(req.query,page || 1)
        const limit=Number(req.query,limit || 5)
        
        const skip=(page-1) * limit

        const books=await BookModal.find()
        .sort({createdAt:-1})
        .skip(skip)
        .limit(limit)

        if(!books || books.length===0){
            return res.status(400).json({message:"No books data found"})
        }
        const totalbooks=await BookModal.countDocuments()
        const totalpages=Math.ceil(totalbooks/limit)

        return res.status(200).json({message:"books fetched successfully",
            books,
            pagination:{
            currentPage:page,
            limit,
            totalbooks,
            totalpages,
            hasNextPage:page<totalpages,
            hasPrevPage:page>1 && page <=totalpages
            }
    })
    } catch (error) {
        console.log("err in getting books",error.message)
        return res.status(500).json({message:"err in getting books",err:error.message})
    }
}

export const getSingleBook=async (req,res) => {
    try {
        const {id}=req.params
       
        if(!id){
           return res.status(404).json({message:"id not found"})
        }
        const book=await BookModal.findById(id)
        if(!book){
           return res.status(404).json({message:"book not found"})
        }
        return res.status(200).json({message:"book fetched successfully",book})
        
    }catch (error) {
        console.log("err in getting book",error.message)
        return res.status(500).json({message:"err in getting book",err:error.message})
    }
}

export const deleteBook=async (req,res) => {
    try {
        const {id}=req.params
       
        if(!id){
           return res.status(404).json({message:"id not found"})
        }
        const book=await BookModal.findById(id)
        if(!book){
           return res.status(404).json({message:"book not found or already deleted"})
        }
        const deletedBook=await BookModal.deleteOne({_id:id})
        if(!deletedBook){
           return res.status(400).json({message:"err in deleting book"})
        }
        return res.status(200).json({message:"book deleted successfully"})

    }catch (error) {
        console.log("err in deleting book",error.message)
        return res.status(500).json({message:"err in deleting book",err:error.message})
    }
}

export const updateBook=async (req,res) => {
    try {
        const {id}=req.params
       
        if(!id){
           return res.status(404).json({message:"id not found"})
        }
        const book=await BookModal.findById(id)
        if(!book){
           return res.status(404).json({message:"book not found or already deleted"})
        }
        const {title,author,description,genre,publishedYear,isbn,price,availability}=req.body

        const updatedBook=await BookModal.updateOne({_id:id},{
             $set:{
             title:title ?? book.title,
             author:author ?? book.author,
             description:description ?? book.description,
             genre:genre ?? book.genre,
             publishedYear:publishedYear ?? book.publishedYear,
             isbn:isbn ?? book.isbn,
             price:price ?? book.price,
             availability:availability ?? book.availability
             }
        },{runValidators:true})

        if(!updatedBook){
           return res.status(400).json({message:"err in updating book"})
        }
        return res.status(200).json({message:"book updated successfully"})

    }catch (error) {
        console.log("err in deleting book",error.message)
        return res.status(500).json({message:"err in deleting book",err:error.message})
    }
}
