import mongoose from 'mongoose';
import 'dotenv/config';

async function connectDb(){
    try{
        await mongoose.connect(process.env.MONGO_URL);
        console.log('connected to database');
    }
    catch(err){
        console.error("error occur in connecting database ",err)
    }
}

export default connectDb