import {Request,Response} from 'express'
import { SignUpSchema } from '../schemas/auth.schema.js';
import { prisma } from '../utils/prisma.js';
import bcrypt from 'bcryptjs';
import { generateTokens } from '../utils/jwt.utils.js';

const signup = async (req:Request,res:Response)=>{
    // 1. validate the input
    const validatedData = SignUpSchema.safeParse(req.body)

    if(validatedData.success){
        const {email,password,name} = validatedData.data

        // 2. Check if the user exists in the DB
        const existingUser = await prisma.user .findUnique({where:{email}})

        if (existingUser){
             return res.status(409).json({ error: 'Email already registered' })
        }

        // 3. Hash password — NEVER store plain text
        const passwordHash = await bcrypt.hash(password, 12)

        // 4. create user in the database
        const user = await prisma.user.create({
            data:{ email, passwordHash, name },
            select:{id:true,email:true,name:true}
        })

        // 5. Generate JWT and return to client
        const tokens = generateTokens({ userId: user.id, email: user.email })

        return res.status(201).json({user,...tokens})
    }
    else{
        res.status(400).json('Invalid user credentials')
    }
}   


export {signup};