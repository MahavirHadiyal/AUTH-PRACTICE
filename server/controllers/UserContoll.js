

import User from "../models/User.js";


export const Register = async (req, res) => {

    try {

        const { name, email, pass } = req.body;

        const user = await User.findOne({ email })

        if (user) {

            return res.json({suceess:false,message:"Already exist"})
        }


        await User.create({ name: name, email: email, password: pass })

         return res.json({suceess:true,message:"Register Successfully"})

    } catch (error) {

        return res.json({suceess:false,message:error})
    }

}

export const Login = async (req, res) => {

    try {

        const { email, pass } = req.body;

        const user = await User.findOne({ email })

        if (!user) {
            return res.json({suceess:false,message:"not exist"})
        }

        if(user.password !== pass){
            return res.json({suceess:false,message:"invalid password"})
        }

        res.json({suceess:true,message:"login Successfully"})

    } catch (error) {
        res.json({suceess:false,message:error})
    }

}