import mongoose from "mongoose"

const ProfileSchema = new mongoose.Schema({

name:{
type:String,
default:"Student"
},


email:{
type:String,
required:true,
unique:true
},

bio:{
type:String,
default:"",
maxLength:250
},

avatar:{
type:String,
default:"/default-avatar.png"
}

},{timestamps:true})

export default mongoose.models.Profile || mongoose.model("Profile",ProfileSchema)
