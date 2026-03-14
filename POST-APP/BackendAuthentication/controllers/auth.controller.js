import userModel from "../models/userModel.js";
import jwt from 'jsonwebtoken';

export async function registerUser(req,res){
    // console.log(req.body)
    const {username, email, password} = req.body

    const isUserAlreadyExists = await userModel.findOne({
        email
    })

    if(isUserAlreadyExists){
        res.status(409).json({
            message: "user already exists"
        })
    }

    const user = await userModel.create({
        username, email, password
    })

    const token = jwt.sign({id: user._id},process.env.JWT_SECRET)

    res.cookie('token',token)

    res.status(201).json({
        message: "data fetched successfully",
        user
    })
}

