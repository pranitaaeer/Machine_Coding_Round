import mongoose, { Schema } from "mongoose";

const BookSchema=new Schema({
    title:{
        type:String,
        required:[true,"book title is required"]
    },
    author:{
        type:String,
        required:[true,"author name is required"],
        lowercase:true
    },
    description:{
        type:String,
        required:[true,"description is required"],
    },
    genre:{
        type:String,
        required:[true,"genre is required"],
    },
    publishedYear:{
        type:Number,
        default:()=>new Date().getFullYear(),
    },
    isbn:{
        type:String,
        required:[true,"isbn is required"],
        unique:true
    },
    price:{
        type:Number,
        default:0
    },
    availability:{
        type:Boolean,
        default:true
    }

},{timestamps:true})

export const BookModal=mongoose.model("Book",BookSchema)