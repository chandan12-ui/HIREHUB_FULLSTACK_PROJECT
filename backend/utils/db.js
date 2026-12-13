import mongoose from "mongoose";

const conectDB=async()=>{
    try {
         await mongoose.connect(process.env.MONGO_URL);
         console.log("MongoDb Connected SucessFully");
    } catch (error) {
        console.log(error)
        
    }

}
export default conectDB;