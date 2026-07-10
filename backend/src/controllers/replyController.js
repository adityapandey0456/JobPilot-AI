const axios =
require("axios");


const Application =
require("../models/Application");





exports.syncReplies =
async(req,res)=>{


try{



const response =
await axios.get(

"http://localhost:8000/check-replies"

);



const replies =
response.data;



const applications =
await Application.find();



let updated=[];






for(const reply of replies){



if(

reply.status==="INTERVIEW" ||

reply.status==="REJECTED" ||

reply.status==="WAITING"

){






for(const app of applications){



const company =
app.company
.toLowerCase()
.replace(/[^a-z0-9]/g,"");





const emailText =
(

reply.from +

reply.subject +

reply.message

)

.toLowerCase()

.replace(/[^a-z0-9]/g,"");






let matched=false;







// company match

if(

company &&

emailText.includes(company)

){

matched=true;

}







// domain fallback

const domainMatch =

reply.from.match(

/@([a-zA-Z0-9.-]+)/

);




if(domainMatch){


const domain =
domainMatch[1]

.split(".")[0]

.toLowerCase();




if(

company.includes(domain) ||

domain.includes(company)

){

matched=true;

}


}








if(matched){





const result =
await Application.findByIdAndUpdate(


app._id,


{

status:

reply.status,



hrReply:

reply.message,



gmailId:

reply.gmail_id



},


{

new:true

}


);





updated.push(

result

);





}



}



}



}








res.json({


message:

"Replies synced",


checked:

replies.length,


updated:

updated.length,


applications:

updated


});






}

catch(error){



console.log(

"Reply Sync Error:",

error.message

);



res.status(500).json({

error:error.message

});



}



};