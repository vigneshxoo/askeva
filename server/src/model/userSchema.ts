import mongoose, { Schema } from "mongoose";


export  interface Users{
    name:String,
    email:string,
    password:string
}

const userschema=new Schema<Users>({
    name:{type:String,required:true},
    email:{type:String,required:true,unique:true},
    password:{type:String,required:true}
})


const user: mongoose.Model<Users> = mongoose.models.user || mongoose.model<Users>("user", userschema);
export default user;
