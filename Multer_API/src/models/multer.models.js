import mongoose,{Schema} from "mongoose";

const multerSchema=new Schema({
    image:{
        type:String,
        required:[true,"image is required"],
    },
    public_url:{
        type:String,
        required:[true,"image is required"],
    }
},{timestamps:true})

export const MulterModal=mongoose.model("MulterModal",multerSchema)