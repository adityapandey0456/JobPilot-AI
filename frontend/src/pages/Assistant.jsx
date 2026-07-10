import { useState } from "react";

import API from "../api/api";


import {

Send,

Bot,

User,

Trash2

} from "lucide-react";








function Assistant(){



const [messages,setMessages] = useState([

{

sender:"ai",

text:"Hi 👋 I am JobPilot AI. Ask me anything."

}

]);




const [input,setInput] = useState("");

const [loading,setLoading] = useState(false);









// ==========================
// SEND MESSAGE
// ==========================



const sendMessage = async()=>{



if(!input.trim() || loading)

return;





const currentMessage = input;





const userMsg = {

sender:"user",

text:currentMessage

};





setMessages(prev=>([

...prev,

userMsg

]));





setInput("");







try{



setLoading(true);





const res =

await API.post(

"/chat",

{

message:

currentMessage

}

);







setMessages(prev=>([


...prev,


{

sender:"ai",

text:

res.data.reply

}


]));








}

catch(error){



console.log(error);




setMessages(prev=>([


...prev,


{

sender:"ai",

text:

"⚠️ Something went wrong. Please try again."

}


]));



}

finally{



setLoading(false);



}



};










// ==========================
// CLEAR CHAT MEMORY
// ==========================




const clearChat = async()=>{



try{



await API.delete(

"/chat/clear"

);






setMessages([


{

sender:"ai",

text:

"Hi 👋 I am JobPilot AI. Ask me anything."

}


]);






}

catch(error){


console.log(error);


}



};









return (

<div className="h-[85vh] flex flex-col">







{/* HEADER */}



<div className="
flex
justify-between
items-center
mb-5
">



<h1 className="
text-3xl
font-bold
flex
gap-3
items-center
">

<Bot/>

JobPilot Assistant

</h1>






<button

onClick={clearChat}

className="
bg-red-600
hover:bg-red-700
px-4
py-2
rounded-xl
flex
gap-2
items-center
"

>


<Trash2 size={18}/>


Clear


</button>





</div>










{/* CHAT AREA */}


<div className="
flex-1
bg-slate-900
rounded-2xl
p-5
overflow-y-auto
border
border-slate-700
">









{

messages.map((msg,i)=>(




<div


key={i}


className={

`
flex
gap-3
mb-5

${

msg.sender==="user"

?

"justify-end"

:

"justify-start"

}

`

}

>






{


msg.sender==="ai"

&&

<Bot className="text-blue-400"/>


}








<div className="
max-w-xl
bg-slate-800
p-4
rounded-xl
whitespace-pre-line
leading-relaxed
">


{msg.text}


</div>







{


msg.sender==="user"

&&

<User className="text-green-400"/>


}







</div>




))

}










{


loading &&


<div className="
flex
gap-3
items-center
text-gray-400
">

<Bot/>

AI thinking...


</div>


}








</div>











{/* INPUT */}



<div className="
flex
gap-3
mt-5
">






<input


value={input}


onChange={(e)=>

setInput(

e.target.value

)

}



onKeyDown={(e)=>{


if(e.key==="Enter")


sendMessage();



}}




placeholder=

"Ask anything..."



className="
flex-1
bg-slate-800
p-4
rounded-xl
outline-none
border
border-slate-700
"




/>








<button


onClick={sendMessage}


disabled={loading}



className="
bg-blue-600
hover:bg-blue-700
px-6
rounded-xl
disabled:opacity-50
"

>


<Send/>


</button>







</div>







</div>


);



}




export default Assistant;