import  express  from "express";
import { Signup } from "../controllor/Singup";
import { Login } from "../controllor/Login";
import { Dash } from "../controllor/DashBorad";
import { ProductRouter } from "../ProducterRoute/ProductAuth";
import { logout } from "../controllor/Logout";
import { Profile } from "../controllor/Profile";
export  const Route=express.Router()

Route.post('/signup',Signup)
Route.post('/login',Login)
Route.post('/logout',logout)

Route.get('/dash',ProductRouter,Dash)
Route.get('/profile',ProductRouter,Profile)
