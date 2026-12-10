import { PostsModel } from "../models/posts.models.js"
import { uplodToUploadthing } from "../utils/uploadthing.js"


export const createPost=async(req,res)=>{
    try {
        const image=req.file
        if(!image){
            return res.status(400).json({message:"image is required"})
        }
        const {title,description} = req.body
        if(!title || !description){
            return res.status(400).json({message:"title and description both are required"})
        }
        const response= await uplodToUploadthing(image.path,image.originalname,image.mimetype)
        if(!response?.data){
            return res.status(400).json({message:"err in uploading posts on uploadthing"})
        }
        const post=await PostsModel.create({
            post:response?.data?.ufsUrl,
            title,
            description
        })
        return res.status(201).json({message:"post creates successfully",post})

    } catch (error) {
        console.log("err in creating posts",error.message)
        return res.status(500).json({message:"err in creating posts",err:error.message})
    }
}