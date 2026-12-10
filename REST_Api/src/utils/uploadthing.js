import {UTApi, UTFile} from "uploadthing/server"
import fs from "fs"

const utApi=new UTApi({
    token:process.env.UPLOADTHING_TOKEN
})

export const uplodToUploadthing= async(filepath,originalname,mimetype)=>{
    try {
        const buffer=fs.readFileSync(filepath)
        const file=new UTFile([buffer],originalname,{type:mimetype})
        const res=await utApi.uploadFiles(file)
        return res
    } catch (error) {
        console.log("err in uploading post on uploadthing",error.message)
    }finally{
        if(fs.existsSync(filepath)){
            fs.unlinkSync(filepath)
        }
    }
}