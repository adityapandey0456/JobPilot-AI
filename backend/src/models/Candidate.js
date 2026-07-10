const mongoose =
require("mongoose");


const candidateSchema =
new mongoose.Schema(

{

name:{
type:String
},


profile_summary:{
type:String
},


skills:{
type:Object
},


projects:[
{
type:Object
}
],


experience_level:{
type:String
},


recommended_jobs:[
{
type:String
}
],


missing_skills:[
{
type:String
}
],


resume_score:{
type:Number
}


},

{
timestamps:true
}

);



module.exports =
mongoose.model(
"Candidate",
candidateSchema
);