import express from "express"
const server = express()

//post
server.use(express.json())

server.listen(3000, ()=> {
  console.log('server berjalan di port 3000')
})
