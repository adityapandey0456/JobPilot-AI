const Candidate =
require("../models/Candidate");



exports.getProfile =
async(req,res)=>{


try{


const profile =
await Candidate.findOne()
.sort({

createdAt:-1

});



res.json(profile);



}

catch(error){


res.status(500).json({

error:error.message

});


}


};