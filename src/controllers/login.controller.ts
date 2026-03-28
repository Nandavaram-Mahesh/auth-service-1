import { Request,Response,NextFunction } from "express"
import bcrypt from "bcryptjs"
import { LoginSchema } from "../schemas/auth.schema.js"
import { prisma } from "../utils/prisma.js"
import { generateTokens } from "../utils/jwt.utils.js"
import z from "zod"


const DUMMY_HASH = '$2b$12$AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA'

const login = async (req: Request, res: Response) => {
  try {
    // 1. Validate input
    const { email, password } = LoginSchema.parse(req.body)

    // 2. Find user by email
    const user = await prisma.user.findUnique({ where: { email } })

    // 3. Compare password (always run bcrypt to prevent timing attacks)
    const isValid = await bcrypt.compare(
      password,
      user?.passwordHash ?? DUMMY_HASH
    )

    // 4. Reject if user not found OR password wrong
    if (!user || !isValid) {
      return res.status(401).json({ error: 'Invalid credentials' })
    }

    // 5. Issue new tokens
    const tokens = generateTokens({ userId: user.id, email: user.email })

    res.json({
      user: { id: user.id, email: user.email, name: user.name },
      ...tokens
    })

  } catch (err) {
    if (err instanceof z.ZodError) {
      return res.status(400).json({ error: err.issues })
    }
    res.status(500).json({ error: 'Internal server error' })
  }
}

export {login};