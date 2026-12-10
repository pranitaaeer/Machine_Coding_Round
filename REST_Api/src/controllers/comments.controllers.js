import { CommentsModel } from "../models/comments.models.js"
import { PostsModel } from "../models/posts.models.js"


export const addcomment=async(req,res)=>{
    try {
        const {postId}=req.params
        if(!postId){
            return res.status(400).json({message:"postId is required"})
        }
        const existedPost=await PostsModel.findById(postId)
        if(!existedPost){
            return res.status(400).json({message:"post not exist "})
        }
        const {comment} = req.body
        if(!comment){
            return res.status(400).json({message:"comment is required"})
        }
        
        const newComment=await CommentsModel.create({
            post:postId,
            comment
        })
        existedPost.comments.push(newComment)
        existedPost.save()

        return res.status(200).json({message:" comment add successfully",comment:newComment})

    } catch (error) {
        console.log("err in adding comments",error.message)
        return res.status(500).json({message:"err in adding comments",err:error.message})
    }
}

export const getComments=async(req,res)=>{
    try {
        const {page=1,limit=5}=req.query
        
        const comments=await CommentsModel.find().sort({createdAt:-1}).skip((page-1)*limit).limit(limit)
        if(!comments || comments.length===0){
        return res.status(400).json({message:"no comments found",})
        }
        return res.status(200).json({message:" comment fetched successfully",comments})

    } catch (error) {
        console.log("err in fetching comments",error.message)
        return res.status(500).json({message:"err in fetching comments",err:error.message})
    }
}