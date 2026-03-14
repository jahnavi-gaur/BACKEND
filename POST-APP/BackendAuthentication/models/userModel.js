import mongoose from 'mongoose';

const userScema = mongoose.Schema({
    username: String,
    email: {
        type: String,
        unique: true
    },
    password: String 
})

const userModel = mongoose.model('user',userScema)

export default userModel;