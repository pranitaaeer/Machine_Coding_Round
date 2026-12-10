import mongoose,{Schema} from "mongoose";

const CommentsSchema=new Schema({
    comment:{
        type:String,
        required:[true,"comment is required"]
    },
    post:{
        type:mongoose.Types.ObjectId,
        ref:"Posts",
        required:[true,"post is required"]
    },
    
},{timestamps:true})

export const CommentsModel=mongoose.model("Comments",CommentsSchema)