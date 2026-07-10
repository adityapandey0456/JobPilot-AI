const axios =
require("axios");



exports.sendApplicationEmail =
async(

to,
subject,
body

)=>{


const response =
await axios.post(

"http://localhost:8000/send-email",

{

to_email:to,

subject:subject,

body:body

}

);


return response.data;


};