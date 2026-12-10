import mongoose,{Schema} from "mongoose";

const PostsSchema=new Schema({
    post:{
        type:String,
        required:[true,"post is required"]
    },
    title:{
        type:String,
        required:[true,"title is required"]
    },
    description:{
        type:String,
        required:[true,"description is required"]
    },
    comments:[{
        type:mongoose.Types.ObjectId,
        ref:"Comments",
        default:[]
        }
    ]
},{timestamps:true})

export const PostsModel=mongoose.model("Posts",PostsSchema)