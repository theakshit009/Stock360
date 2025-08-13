import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import helmet from 'helmet'
import { connectDB } from './config/db.js'

const app = express()

await connectDB()

app.use(helmet())
app.use(cors())
app.use(express.json())
app.use(cookieParser())

app.get('/', (req, res) => {
    res.json({
        message: "Stock360 is running Successfully"
    })
})

export default app