import express from 'express';
import { loginUser, registerUser, logoutUser} from '../controllers/auth.controller.js';

const authRoutes= express.Router();

authRoutes.post('/register',registerUser)
authRoutes.post('/login',loginUser)
authRoutes.post('/logout', logoutUser)


export default authRoutes































































// import express from 'express';
// import {registerUser, loginUser } from '../controllers/auth.controller.js';


// const authRoute = express.Router()

// authRoute.post('/register',registerUser)

// authRoute.post('/login', loginUser)


// export default authRoute