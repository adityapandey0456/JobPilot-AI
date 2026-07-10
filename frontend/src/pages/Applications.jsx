import { useEffect, useState } from "react";

import API from "../api/api";


import {

Mail,
RefreshCcw,
CheckCircle,
XCircle,
Clock,
Eye,
Send

} from "lucide-react";






function Applications(){


const [apps,setApps] = useState([]);

const [loading,setLoading] = useState(false);

const [selected,setSelected] = useState(null);

const [mailBox,setMailBox] = useState(null);



const [mailForm,setMailForm] = useState({

to:"",

subject:"",

body:""

});







useEffect(()=>{


loadApplications();


},[]);









// ==========================
// LOAD APPLICATIONS
// ==========================


const loadApplications = async()=>{


try{


const res =
await API.get(
"/applications"
);



setApps(
res.data
);



}

catch(error){

console.log(error);

}



};










// ==========================
// AUTO SYNC HR REPLIES
// ==========================


const syncReplies = async()=>{


try{


setLoading(true);



await API.get(
"/replies/sync"
);



await loadApplications();



alert(
"HR Replies Updated ✅"
);



}

catch(error){


console.log(error);


alert(
"Sync failed"
);


}

finally{

setLoading(false);

}


};









// ==========================
// SEND MANUAL EMAIL
// ==========================


const sendManualMail = async()=>{


try{


if(!mailForm.to){


alert(
"Enter HR email"
);


return;


}





setLoading(true);




await API.post(

"/applications/send-mail",

{

applicationId:

mailBox._id,


to:

mailForm.to,


subject:

mailForm.subject,


body:

mailForm.body


}

);






alert(

"Email sent successfully 🚀"

);




setMailBox(null);



await loadApplications();





}

catch(error){


console.log(error);


alert(
"Mail sending failed"
);


}

finally{

setLoading(false);

}


};









const statusIcon=(status)=>{


if(status==="INTERVIEW")

return <CheckCircle className="text-green-500"/>;



if(status==="REJECTED")

return <XCircle className="text-red-500"/>;



return <Clock className="text-yellow-500"/>;


};











return(

<div className="p-8 text-white">









{/* HEADER */}



<div className="
flex
justify-between
items-center
mb-8
">


<h1 className="text-3xl font-bold">

📩 Applications Tracker

</h1>





<button

onClick={syncReplies}

className="
bg-blue-600
px-5
py-3
rounded-xl
flex
gap-2
items-center
"

>

<RefreshCcw/>


{

loading ?

"Checking..."

:

"Sync HR Replies"

}


</button>



</div>











{/* APPLICATION CARDS */}


<div className="grid gap-5">


{


apps.map(app=>(


<div

key={app._id}

className="
bg-slate-900
border
border-slate-700
rounded-2xl
p-5
"

>





<div className="
flex
justify-between
items-center
">


<div>


<h2 className="text-xl font-bold">

{app.company}

</h2>



<p className="text-gray-400">

{app.role}

</p>



</div>






<div className="
flex
gap-2
items-center
">


{statusIcon(app.status)}


<span>

{app.status}

</span>


</div>



</div>










<div className="
grid
grid-cols-4
gap-4
mt-5
">



<p>

🎯 {app.matchScore}%

</p>




<p>

📍 {app.location}

</p>







<button

onClick={()=>setSelected(app)}

className="
border
border-slate-600
rounded-lg
p-2
flex
gap-2
justify-center
"

>

<Eye size={18}/>

Reply

</button>








<button


onClick={()=>{


setMailBox(app);



setMailForm({

to:"",


subject:

`Application for ${app.role}`,


body:

`Dear HR,

I am interested in the ${app.role} position at ${app.company}.

Please consider my application.

Thank you.`


});


}}



className="
border
border-green-600
rounded-lg
p-2
flex
gap-2
justify-center
"

>


<Send size={18}/>


Send Mail


</button>





</div>





</div>


))


}


</div>









{/* VIEW REPLY */}



{

selected &&


<div className="
fixed
inset-0
bg-black/70
flex
items-center
justify-center
">


<div className="
bg-slate-900
p-8
rounded-2xl
w-[600px]
">


<h2 className="text-2xl mb-5">

<Mail/>

HR Reply

</h2>



<p>

{

selected.hrReply ||

"No reply received"

}

</p>



<button

onClick={()=>setSelected(null)}

className="
mt-5
bg-red-600
px-5
py-2
rounded
"

>

Close

</button>


</div>

</div>


}










{/* SEND MAIL MODAL */}



{


mailBox &&



<div className="
fixed
inset-0
bg-black/70
flex
items-center
justify-center
">


<div className="
bg-slate-900
p-8
rounded-2xl
w-[650px]
space-y-4
">



<h2 className="text-2xl">

✉️ Send Mail

</h2>






<input

placeholder="HR Email"

value={mailForm.to}

onChange={e=>

setMailForm({

...mailForm,

to:e.target.value

})

}


className="
w-full
bg-slate-800
p-3
rounded
"


/>






<input

value={mailForm.subject}

onChange={e=>

setMailForm({

...mailForm,

subject:e.target.value

})

}

className="
w-full
bg-slate-800
p-3
rounded
"

/>







<textarea

value={mailForm.body}


onChange={e=>

setMailForm({

...mailForm,

body:e.target.value

})

}


className="
w-full
h-60
bg-slate-800
p-3
rounded
"


/>






<button

onClick={sendManualMail}

disabled={loading}

className="
bg-green-600
px-5
py-2
rounded
"

>


{

loading ?

"Sending..."

:

"Send 🚀"

}


</button>





<button

onClick={()=>setMailBox(null)}

className="
ml-3
bg-red-600
px-5
py-2
rounded
"

>

Cancel

</button>





</div>


</div>


}








</div>

)


}





export default Applications;