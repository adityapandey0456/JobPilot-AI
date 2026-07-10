const mongoose = require("mongoose");





const applicationSchema = new mongoose.Schema(

{




// =======================
// JOB DETAILS
// =======================


company:{

type:String,

required:true,

trim:true

},





role:{

type:String,

required:true,

trim:true

},





location:{

type:String,

default:"Remote"

},






// =======================
// AI MATCH DATA
// =======================


matchScore:{

type:Number,

default:0

},








// =======================
// APPLICATION STATUS
// =======================



status:{


type:String,


enum:[


"APPLIED",


"EMAIL_SENT",


"WAITING",


"INTERVIEW",


"REJECTED",


"FAILED"


],


default:"APPLIED"


},









// =======================
// EMAIL DATA
// =======================



emailSubject:{


type:String,


default:""


},






emailBody:{


type:String,


default:""


},








gmailId:{


type:String,


default:""


},








// =======================
// HR REPLY DATA
// =======================



hrReply:{


type:String,


default:""


},







replyDate:{


type:Date


},








// =======================
// DATE
// =======================


appliedDate:{


type:Date,


default:Date.now


}






},



{


timestamps:true


}



);











// =======================
// STOP DUPLICATES
// company + role only once
// =======================


applicationSchema.index(


{


company:1,


role:1


},


{


unique:true


}


);









module.exports = mongoose.model(


"Application",


applicationSchema


);