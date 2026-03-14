import express from 'express'
import jwt from 'jsonwebtoken'
import userModel from '../models/userModel.js'

const router = express.Router()

router.post('/create',async (req,res)=>{
    const token = req.cookies.token; 
    
    //req m token nhi h to user unauthorize 
    if(!token){
        return res.status(401).json({
            message: "Unauthorized"
        })
    }

    //token h pr galat h shi ye to verify kro
    try{
        const decoded = jwt.verify(token,process.env.JWT_SECRET)
        const user = await userModel.findOne({
            _id: decoded.id
        })
        console.log(user)
    }
    catch(err){
        return res.status(401).json({
            message: "Token is invalid"
        })
    }

    console.log('post created successfully')
})

export default router