import express from 'express';
import {router as authRouterV1} from './v1/auth.route.js'



const router = express.Router()

router.use('/v1',authRouterV1)
// router.use('/v2')


export {router};