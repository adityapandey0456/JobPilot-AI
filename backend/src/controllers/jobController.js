const axios =
require("axios");


const Job =
require("../models/Job");




// fetch real jobs

exports.fetchJobs =
async(req,res)=>{


try{


const response =
await axios.get(

"https://remotive.com/api/remote-jobs",

{

params:{

search:"software developer"

}

}

);



const jobs =
response.data.jobs;



let savedJobs=[];




for(const job of jobs.slice(0,20)){


const saved =
await Job.create({

company:
job.company_name,


title:
job.title,


location:
job.candidate_required_location,


description:
job.description,


applyUrl:
job.url,


source:
"Remotive"


});



savedJobs.push(saved);



}




res.json({

message:
"Jobs fetched successfully 🚀",


total:
savedJobs.length,


jobs:
savedJobs


});




}

catch(error){


res.status(500).json({

error:error.message

});


}



};







// get saved jobs


exports.getJobs =
async(req,res)=>{


try{


const jobs =
await Job.find()
.sort({

createdAt:-1

});



res.json({

total:
jobs.length,


jobs

});



}

catch(error){


res.status(500).json({

error:error.message

});


}


};