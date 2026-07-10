const fs =
require("fs");

const pdf =
require("pdf-parse");

const axios =
require("axios");

const Candidate =
require("../models/Candidate");



exports.uploadResume =
async(req,res)=>{


try{


const file =
req.file;


if(!file){

return res.status(400).json({

error:"No resume uploaded"

});

}



const buffer =
fs.readFileSync(
file.path
);


const data =
await pdf(buffer);


const resumeText =
data.text;



const aiResponse =
await axios.post(

"http://localhost:8000/analyze-resume",

{
resume_text:resumeText
}

);



const savedProfile =
await Candidate.create(

aiResponse.data

);



res.json({

message:
"Resume analyzed & saved 🧠",

candidate:
savedProfile

});



}

catch(error){


res.status(500).json({

error:error.message

});


}


};