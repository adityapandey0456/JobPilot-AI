const Application =
require("../models/Application");


const Candidate =
require("../models/Candidate");





exports.getAnalytics =
async(req,res)=>{


try{


const total =
await Application.countDocuments();



const interviews =
await Application.countDocuments({

status:"INTERVIEW"

});



const rejected =
await Application.countDocuments({

status:"REJECTED"

});



const waiting =
await Application.countDocuments({

status:"WAITING"

});





const latestCandidate =
await Candidate.findOne()
.sort({

createdAt:-1

});






const interviewRate =
total===0

?

0

:

Math.round(

(interviews/total)*100

);








res.json({



totalApplications:

total,



interviews,



rejected,



waiting,



interviewRate,



resumeScore:

latestCandidate?.resume_score || 0,



topSkills:

latestCandidate

?

Object.values(

latestCandidate.skills

)

.flat()

.slice(0,10)

:

[],




suggestions:[

"Improve DSA problem solving",

"Add Docker deployment experience",

"Build production level projects",

"Improve system design basics"

]



});








}

catch(error){


res.status(500).json({

error:error.message

});


}




};