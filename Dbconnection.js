import mongoose from "mongoose";
import { dbname } from "./dbname.js";
const connectdb = async ()=>{
try {
    const mongoUri = `${process.env.MOngoDB.replace(/\/$/, '')}/${dbname}`;
    await mongoose.connect(mongoUri)
    console.log('data abse is connected')
} catch (error) {
    console.log("error occur while connecting withd ata base " , error)
}
}
export default connectdb
