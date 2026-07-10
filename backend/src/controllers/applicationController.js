// const axios = require("axios");

const Application = require("../models/Application");

const Candidate =
require("../models/Candidate");


const Job =
require("../models/Job");


const axios =
require("axios");
const {

sendApplicationEmail

}=require(

"../services/gmailService"

);



// =====================================
// SAVE APPLICATION MANUALLY
// =====================================


exports.saveApplication =
async(req,res)=>{


try{


const app =
await Application.create(
req.body
);


res.json({

message:"Application saved",

application:app

});


}

catch(error){


res.status(500).json({

error:error.message

});


}


};






// =====================================
// GET ALL APPLICATIONS
// =====================================



exports.getApplications =
async(req,res)=>{


try{


const apps =
await Application.find()
.sort({

createdAt:-1

});



res.json(apps);



}

catch(error){



res.status(500).json({

error:error.message

});



}



};









// =====================================
// AI AUTO APPLY
// =====================================



exports.autoApply =
async(req,res)=>{


try{



// ----------------------------
// GET LATEST RESUME
// ----------------------------


const candidate =
await Candidate.findOne()
.sort({

createdAt:-1

});




if(!candidate){


return res.status(404).json({

message:"Upload resume first"

});


}






// ----------------------------
// GET JOBS + REMOVE DUPLICATES
// ----------------------------



let jobs =
await Job.find();



const jobMap =
new Map();



jobs.forEach(job=>{


const key =
(
job.company+
"-"+
job.title
)
.toLowerCase();



if(!jobMap.has(key)){


jobMap.set(
key,
job
);


}


});




jobs =
Array.from(
jobMap.values()
);






if(jobs.length===0){


return res.status(404).json({

message:"No jobs found"

});


}









// ----------------------------
// SEND TO AI
// ----------------------------


const aiResponse =
await axios.post(

"http://localhost:8000/rank-jobs",

{


resume_analysis:
candidate,


jobs:
jobs


}

);





let rankedJobs =
aiResponse.data.ranked_jobs;








// ----------------------------
// REMOVE AI DUPLICATES ALSO
// ----------------------------


const aiMap =
new Map();



rankedJobs.forEach(job=>{


const key =
(
job.company+
"-"+
job.title
)
.toLowerCase();



if(!aiMap.has(key)){


aiMap.set(
key,
job
);


}



});




rankedJobs =
Array.from(
aiMap.values()
);








let applied=[];


let skipped=[];









// ----------------------------
// PROCESS JOBS
// ----------------------------



for(const job of rankedJobs){



const score =
Number(
job.match.match_score
);



const decision =
job.match.decision;





if(

score >= 65

&&

(
decision === "APPLY"

||

decision === "MAYBE"

)

){





// ----------------------------
// ALREADY APPLIED CHECK
// ----------------------------


const exists =
await Application.findOne({


company:
job.company,


role:
job.title


});






if(exists){



skipped.push({


company:
job.company,


role:
job.title,


score:
score,


reason:
"Already applied"


});



continue;



}









// ----------------------------
// SAVE APPLICATION
// ----------------------------


const mail =
await sendApplicationEmail(


"hr@example.com",


`Application for ${job.title}`,


`
Hello Hiring Team,

I am interested in ${job.title} role at ${job.company}.

My profile matches your requirements.

Thanks
`

);

const saved =
await Application.create({



company:
job.company,


role:
job.title,


location:
job.location,


matchScore:
score,


status:"APPLIED",

gmailId:
mail.result.id,


reason:
job.match.reason,


matchedSkills:
job.match.matched_skills,


missingSkills:
job.match.missing_skills



});








applied.push({



company:
job.company,


role:
job.title,


score:
score,


reason:
job.match.reason,


matchedSkills:
job.match.matched_skills,


missingSkills:
job.match.missing_skills



});





}




else{



skipped.push({



company:
job.company,


role:
job.title,


score:
score,


decision:
decision,


reason:
job.match.reason,


missingSkills:
job.match.missing_skills



});




}



}









// ----------------------------
// RESPONSE
// ----------------------------


res.json({



candidate:
candidate.name,


jobs_found:
rankedJobs.length,


applied:
applied.length,


skipped:
skipped.length,


applications:
applied,


skipped_jobs:
skipped



});







}

catch(error){



console.log(

"Auto Apply Error:",

error.message

);




res.status(500).json({


error:
error.message


});



}



};
// =================================
// SEND MANUAL APPLICATION EMAIL
// =================================


exports.sendManualMail = async(req,res)=>{


try{


const {

applicationId,

to,

subject,

body

}=req.body;





if(!to){


return res.status(400).json({

message:"HR email required"

});


}






// call AI service Gmail sender


const response =
await axios.post(

"http://localhost:8000/send-email",

{

to_email:to,

subject,

body

}

);







const gmailId =

response.data?.gmail_id ||

response.data?.id ||

"";








// update application


const application =
await Application.findByIdAndUpdate(

applicationId,

{

status:"EMAIL_SENT",

gmailId:gmailId,

emailSubject:subject,

emailBody:body

},

{

new:true

}

);








return res.json({

message:"Email sent successfully",

gmailId,

application

});








}

catch(error){



console.log(

"SEND MAIL ERROR:",

error.message

);




return res.status(500).json({

error:error.message

});


}



};