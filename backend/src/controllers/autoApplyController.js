const Job =
require("../models/Job");


const axios =
require("axios");


const Candidate =
require("../models/Candidate");


const Application =
require("../models/Application");









exports.autoApply =
async(req,res)=>{


try{



// ============================
// GET LATEST CANDIDATE
// ============================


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










// ============================
// FETCH JOBS
// ============================



const jobs =
await Job.find();




if(!jobs.length){


return res.status(404).json({

message:"No jobs found"

});


}









// ============================
// AI JOB MATCH
// ============================



const aiResponse =
await axios.post(


"http://localhost:8000/rank-jobs",


{

resume_analysis:candidate,

jobs:jobs

}


);






const rankedJobs =
aiResponse.data.ranked_jobs || [];







let applications=[];

let skipped=[];










for(const job of rankedJobs){



const score =
job?.match?.match_score || 0;



const decision =
job?.match?.decision;









// ============================
// ONLY APPLY GOOD JOBS
// ============================


if(

score >= 70 &&

decision==="APPLY"

){







// ============================
// DUPLICATE CHECK
// ============================



const alreadyApplied =
await Application.findOne({

company:job.company,

role:job.title

});







if(alreadyApplied){



skipped.push({

company:job.company,

role:job.title,

reason:"Already Applied"

});



continue;


}










let emailText="";

let gmailId="";










// ============================
// GENERATE AI EMAIL
// ============================


try{


const emailRes =
await axios.post(

"http://localhost:8000/generate-email",

{

candidate,

job

}

);




emailText =

emailRes.data.generated_email ||

"";



}

catch(err){


console.log(

"Email generation failed",

err.message

);


}










// ============================
// SEND GMAIL
// ============================


try{



if(emailText){



// ==========================
// NO HR EMAIL SKIP
// ==========================


if(!job.hrEmail){


skipped.push({

company:job.company,

role:job.title,

reason:"HR Email not found"

});


continue;


}




// ==========================
// SEND REAL EMAIL
// ==========================


const sendRes =
await axios.post(

"http://localhost:8000/send-email",

{


to_email:

job.hrEmail,


subject:

`Application for ${job.title}`,


body:

emailText


}

);




gmailId =
sendRes.data?.result?.id || "";




gmailId =

sendRes.data?.result?.id ||

"";



}



}

catch(err){



console.log(

"Gmail send failed",

err.message

);


}










// ============================
// SAVE APPLICATION
// ============================



const saved =
await Application.create({



company:

job.company,



role:

job.title,



location:

job.location || "Remote",



matchScore:

score,



status:

gmailId

?

"EMAIL_SENT"

:

"APPLIED",





emailSubject:

`Application for ${job.title}`,





emailBody:

emailText,




gmailId:

gmailId



});









applications.push({


company:

saved.company,



role:

saved.role,



score:

saved.matchScore,



status:

saved.status


});









}

else{



skipped.push({



company:

job.company,



role:

job.title,



score,



reason:

job?.match?.reason ||

"Low Match"



});



}




}









// ============================
// RESPONSE
// ============================


res.json({


candidate:

candidate.name,


jobs_found:

rankedJobs.length,


applied:

applications.length,


skipped:

skipped.length,


applications


});







}

catch(error){



console.log(

"Auto Apply Error:",

error.message

);




res.status(500).json({

error:error.message

});



}



};