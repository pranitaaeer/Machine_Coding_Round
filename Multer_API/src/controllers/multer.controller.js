import { MulterModal } from "../models/multer.models.js"


export const filehandler= async(req,res)=>{
    try {    
        const image=req.body

        if(!image){
          return res.status(400).json({message:"image not found"})
        }

        // upload on uploadthing
        
        const data=await MulterModal.create({
            image,
            public_url:""
        })
        if(!data){
          return res.status(400).json({message:"err in uploading image"})
        }
        return res.status(201).json({message:"image uploaded successfully",image_data:data})
        

    } catch (error) {
        console.log("err in file uploading",error.message)
        return res.status(500).json({message:"err in file uploading",err:error.message})
    }
}