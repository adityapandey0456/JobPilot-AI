const mongoose = require("mongoose");



const jobSchema = new mongoose.Schema(
{

company:{
type:String,
required:true
},


title:{
type:String,
required:true
},


location:{
type:String
},


description:{
type:String
},



// recruiter email

hrEmail:{

type:String,

default:null

},



skills:[String],



source:{

type:String,

default:"manual"

}


},

{

timestamps:true

}

);



module.exports = mongoose.model(
"Job",
jobSchema
);