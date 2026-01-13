import express from "express"
import { PORT, NODE_ENV } from "./config/env.js"
import { connectDB } from "./database/mongodb.js"

import authRouter from "./routes/auth.routes.js"
import userRouter from "./routes/user.routes.js"
import movieRouter from "./routes/movie.routes.js"

const server = express()

server.use(express.json())
server.use('/api/auth', authRouter)
server.use('/api/admin/user', userRouter)
server.use('/api/movie', movieRouter)

server.get('/', (req, res) => res.send('hallo from express 💪🏽'))

server.listen(PORT, ()=> {
  console.log(`👌 Server berjalan di http://127.0.0.1:${PORT}`)

  connectDB
})
