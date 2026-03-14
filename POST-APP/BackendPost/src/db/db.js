import mongoose from "mongoose";

async function connectDb(){
    try{
        await mongoose.connect(process.env.MONGO_URL)
        console.log('connect to db')

    }
    catch(err){
        console.error('error in connecting to database',err)
    }
}

export default connectDb