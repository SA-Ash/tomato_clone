import mongoose from "mongoose";

export const connectDb = async()=>{
    const MONGO_URI = process.env.MONGO_URI as string;
    try {
        await mongoose.connect(MONGO_URI, {
            dbName:"Zomato_Clone"
        })
        console.log("Mongodb connected")
    } catch (error) {
        console.error(error)
    }
}