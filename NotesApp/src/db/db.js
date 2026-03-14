import mongoose from "mongoose";

async function connectDB(){
    await mongoose.connect("mongodb+srv://jahnavi:tJtO3ptZknTnZx2k@backend-sheriyan.letq0od.mongodb.net/LearnBackend")

    console.log('connected to db')
}

export default connectDB