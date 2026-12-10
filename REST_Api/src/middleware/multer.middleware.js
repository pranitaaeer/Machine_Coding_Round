import multer from "multer"
import crypto from "crypto"

const storage=multer.diskStorage({
    destination:function (req,file,cb){
        cb(null, "./public")
    },
    filename:function(req,file,cb){
        cb(null,file.fieldname + '-' + crypto.randomUUID())
    }
})

const upload=multer({storage})

export default upload