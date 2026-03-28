import {z} from "zod";

const SignUpSchema = z.object({
    email:z.email(),
    password:z.string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Need at least one uppercase letter')
    .regex(/[0-9]/, 'Need at least one number'),
    name: z.string().optional()
})


const LoginSchema = z.object({
    email:z.email(),
    password:z.string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Need at least one uppercase letter')
    .regex(/[0-9]/, 'Need at least one number'),
})


type signupInput = z.infer<typeof SignUpSchema>
type loginInput = z.infer<typeof LoginSchema>

export {SignUpSchema,LoginSchema , signupInput,loginInput}