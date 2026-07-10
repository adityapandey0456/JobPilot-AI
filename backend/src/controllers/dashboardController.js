const Application =
require("../models/Application");



exports.getDashboardStats =
async(req,res)=>{


try{


const total =
await Application.countDocuments();



const applied =
await Application.countDocuments({

status:"APPLIED"

});



const rejected =
await Application.countDocuments({

status:"REJECTED"

});



const interview =
await Application.countDocuments({

status:"INTERVIEW"

});



const latest =
await Application.find()
.sort({

createdAt:-1

})
.limit(5);



res.json({

totalApplications:total,

applied,

rejected,

interview,

latestApplications:latest

});


}

catch(error){


res.status(500).json({

error:error.message

});


}



};