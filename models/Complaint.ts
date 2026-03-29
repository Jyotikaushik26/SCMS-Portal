import mongoose,{Schema,models,model} from "mongoose"

const ComplaintSchema = new Schema({

studentEmail:{
type:String,
required:true
},

title:{
type:String,
required:true
},

category:{
type:String,
required:true
},

description:{
type:String,
required:true
},

status:{
type:String,
default:"Pending"
},

createdAt:{
type:Date,
default:Date.now
}

})

const Complaint = models.Complaint || model("Complaint",ComplaintSchema)

export default Complaint
