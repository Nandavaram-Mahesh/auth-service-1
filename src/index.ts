import express from 'express';
import dotenv from 'dotenv';
import {router as authRoute} from './routes/index.js'

dotenv.config()


const app = express()

app.use(express.json())
app.use(express.urlencoded({extended:true}))

app.use('/api',authRoute)

app.listen(process.env.PORT , ()=>console.log('server is running on http://localhost:3000'))

