const axios =
require("axios");


const Candidate =
require("../models/Candidate");


const Chat =
require("../models/Chat");






exports.chatWithAI =
async(req,res)=>{


try{



const {

message

}=req.body;





if(!message){


return res.status(400).json({

error:"Message required"

});

}






// save user message

await Chat.create({

role:"user",

message

});







// get last 10 chats


const history =
await Chat.find()

.sort({

createdAt:-1

})

.limit(10)

.lean();






const formattedHistory =
history

.reverse()

.map(chat=>({

role:

chat.role,


message:

chat.message


}));








const candidate =
await Candidate.findOne()

.sort({

createdAt:-1

});









const response =
await axios.post(

"http://localhost:8000/career-chat",

{

message,

candidate,

history:

formattedHistory

}

);







const aiReply =
response.data.reply;








// save AI response

await Chat.create({

role:"assistant",

message:

aiReply

});








res.json({

reply:

aiReply

});








}

catch(error){



console.log(

"Chat Error:",

error.message

);



res.status(500).json({

error:error.message

});


}



};
// ===============================
// CLEAR CHAT HISTORY
// ===============================


exports.clearChat =
async(req,res)=>{


try{


const Chat =
require("../models/Chat");



await Chat.deleteMany({});



res.json({

message:"Chat history cleared"

});



}

catch(error){


res.status(500).json({

error:error.message

});


}


};