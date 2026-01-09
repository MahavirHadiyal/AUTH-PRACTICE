
import { Login, Register } from "../controllers/UserContoll.js";
import express from 'express'

const userRoute = express.Router()

userRoute.post('/register',Register)
userRoute.post('/Login',Login)

export default userRoute