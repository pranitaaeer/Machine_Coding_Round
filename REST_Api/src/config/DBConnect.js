import mongoose from "mongoose"

export const DBConnect=async () => {
    try {
        const db=await mongoose.connect(process.env.MONGO_URI || "",{dbName:process.env.DBNAME})
        console.log(`database connected successfully on ${db.connections[0].host}`)
    } catch (error) {
        console.log("err in connecting database",error.message)
        process.exit(1)
    }
}