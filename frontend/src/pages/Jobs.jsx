import { useEffect, useState } from "react";

import API from "../api/api";


import {

Briefcase,

MapPin,

Eye,

X,

Mail,

RefreshCcw,

Building2

} from "lucide-react";










function Jobs(){



const [jobs,setJobs] = useState([]);

const [selected,setSelected] = useState(null);

const [replies,setReplies] = useState([]);

const [loading,setLoading] = useState(false);








useEffect(()=>{


loadJobs();

loadReplies();


},[]);











// ==========================
// LOAD JOBS
// ==========================



const loadJobs = async()=>{


try{


const res =
await API.get(

"/jobs"

);



setJobs(

res.data.jobs || []

);



}

catch(error){


console.log(error);


}



};










// ==========================
// LOAD HR REPLIES
// ==========================




const loadReplies = async()=>{


try{


const res =
await API.get(

"/replies/sync"

);



setReplies(

res.data.applications || []

);



}

catch(error){


console.log(error);


}



};










// ==========================
// REFRESH HR
// ==========================



const refreshReplies = async()=>{


setLoading(true);


await loadReplies();


setLoading(false);


};










// ==========================
// APPLY JOB
// ==========================




const applyJob = async()=>{



try{



if(!selected){


alert(

"Select job first"

);


return;


}






setLoading(true);






const res =
await API.post(

"/applications/auto-apply"

);







alert(

`🚀 Applied Successfully: ${res.data.applied}`

);







await loadReplies();






}

catch(error){



console.log(error);



alert(

"❌ Apply failed"

);



}

finally{


setLoading(false);


}




};












return (

<div className="space-y-8">







{/* HEADER */}



<div className="flex justify-between">



<div>


<h1 className="text-4xl font-bold">

💼 Job Center

</h1>




<p className="text-gray-400">

Find jobs & track HR responses

</p>



</div>







<button

onClick={refreshReplies}

className="
bg-blue-600
px-5
py-3
rounded-xl
flex
gap-2
"

>


<RefreshCcw/>


{

loading ?

"Checking..."

:

"HR Replies"

}


</button>






</div>









{/* HR BOX */}



<div className="
bg-slate-900
border
border-slate-700
rounded-2xl
p-5
">



<h2 className="
text-xl
flex
gap-2
mb-4
">

<Mail/>

Latest HR Updates

</h2>







{


replies.length===0


?


<p className="text-gray-500">

No replies found

</p>



:



replies.slice(0,3).map((r,i)=>(



<div

key={i}

className="
flex
justify-between
border-b
border-slate-800
py-3
"

>



<div>


<h3>

{r.company}

</h3>



<p className="text-gray-400">

{r.role}

</p>



</div>





<span className="
bg-slate-800
px-4
py-1
rounded-full
h-fit
">

{r.status}

</span>





</div>



))


}




</div>









{/* MAIN AREA */}



<div className="
grid
grid-cols-3
gap-6
">








{/* JOB CARDS */}



<div className="
col-span-2
grid
grid-cols-2
gap-5
">





{


jobs.map((job,index)=>(



<div

key={index}

className="
bg-slate-900
border
border-slate-700
rounded-2xl
p-5
"

>



<Briefcase/>




<h2 className="
text-xl
mt-3
">

{job.title}

</h2>





<p className="
text-gray-400
mt-2
">

<Building2 className="inline"/>

{" "}

{job.company}

</p>





<p className="
text-gray-400
mt-2
">

<MapPin className="inline"/>

{" "}

{job.location}

</p>








<button


onClick={()=>setSelected(job)}


className="
mt-5
bg-blue-600
px-4
py-2
rounded-xl
flex
gap-2
"

>



<Eye size={18}/>


Details



</button>







</div>



))


}





</div>









{/* DETAILS */}



<div className="
bg-slate-900
border
border-slate-700
rounded-2xl
p-6
h-fit
sticky
top-5
">








{


selected



?



<>





<div className="
flex
justify-between
">



<h2 className="text-2xl">

{selected.title}

</h2>





<X

className="cursor-pointer"

onClick={()=>setSelected(null)}

/>




</div>








<p className="text-gray-400 mt-3">


🏢 {selected.company}


</p>





<p className="mt-2">

📍 {selected.location}

</p>








<h3 className="mt-5 font-bold">

About Job

</h3>






<p className="
text-gray-400
mt-2
max-h-40
overflow-auto
">


{

selected.description ||

"No details available"

}


</p>










<button


onClick={applyJob}


disabled={loading}


className="
mt-5
w-full
bg-green-600
hover:bg-green-700
py-3
rounded-xl
disabled:opacity-50
"

>



{

loading

?

"Applying..."

:

"Apply Now 🚀"


}




</button>





</>





:



<p className="text-gray-500">

Select a job to view details

</p>



}









</div>









</div>







</div>


);


}





export default Jobs;