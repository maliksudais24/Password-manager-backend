import express from "express"
import dotenv from "dotenv"
import connectdb from "./Dbconnection.js"
import cors from "cors"
import cookieParser from "cookie-parser";

import userrouter from "./routes/userroute.js"
import passrouter from "./routes/passroute.js"


 dotenv.config({path: './.env'})
const app = express()
const port = 3000

app.use(cors({
    origin : "http://localhost:5173" ,
    credentials:true
}))
app.use(express.json({limit:"20kb"}))
app.use(express.urlencoded({extended :true,limit:"20kb"}))
app.use(express.static("public"))
app.use(cookieParser())



app.use("/user",userrouter)
app.use("/password",passrouter)

 connectdb().then(()=>{app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})})
