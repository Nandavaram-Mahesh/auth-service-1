import jwt from 'jsonwebtoken';

import { TokenPayload } from './interfaces.utils.js';

const generateTokens = (payload:TokenPayload)=>{
    
    const accessToken = jwt.sign(
        payload,
        process.env.JWT_SECRET!,
        {expiresIn:'5m'}
    )

    const refreshToken = jwt.sign(
        { userId: payload.userId },
        process.env.JWT_SECRET!,
        { expiresIn: '7d' }
    )

    return {accessToken,refreshToken}

}


function verifyToken(token: string): TokenPayload {
  return jwt.verify(token, process.env.JWT_SECRET!) as TokenPayload
}


export {generateTokens , verifyToken};