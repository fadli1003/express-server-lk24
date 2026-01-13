import express from "express"
import { PORT, NODE_ENV } from "./config/env.js"
import { connectDB } from "./database/mongodb.js"

const server = express()

//post
server.use(express.json())

server.get('/', (req, res) => res.send('hallo from express 💪🏽'))

server.listen(PORT, ()=> {
  console.log(`👌 Server berjalan di http://127.0.0.1:${PORT}`)

  connectDB
})
