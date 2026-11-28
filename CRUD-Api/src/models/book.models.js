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
        required:[true,"publishedYear is required"],
        default:()=>new Date().getFullYear(),
    },
    isbn:{
        type:String,
        required:[true,"isbn is required"],
        unique:true
    },
    price:{
        type:Number,
        required:[true,"price is required"],
        default:0
    },
    availability:{
        type:Boolean,
        required:[true,"availability is required"],
        default:true
    }

},{timestamps:true})

export const BookModal=mongoose.model("Book",BookSchema)