import  express ,{Request,Response,Application} from "express";
import bodyParser from "body-parser";
import cors from 'cors'
import connectDB from "./model/ConnectDb";
import cookieParser from "cookie-parser";
import dotenv from 'dotenv'
import { Route } from "./Routes/Route";
dotenv.config()

const app:Application=express()
const Port:number=4000

app.use(bodyParser.urlencoded({extended:true}))
app.use(bodyParser.json())
app.use(cookieParser())
app.use(cors({
  origin: process.env.ORIGIN,
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));
app.use(Route)

app.get("/",(req:Request,Res:Response)=>{
    Res.send("hello vickyh")

})

app.listen(Port,()=>{
    console.log(`App listion ${Port}`)

})






