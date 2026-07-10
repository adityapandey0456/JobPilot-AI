import { useEffect, useState } from "react";

import API from "../api/api";

import ResumeUpload from "./ResumeUpload";

import {
Brain,
Briefcase,
CheckCircle,
XCircle,
Rocket
} from "lucide-react";





function Dashboard(){


const [data,setData]=useState(null);

const [profile,setProfile]=useState(null);





useEffect(()=>{

loadDashboard();

},[]);






const loadDashboard=async()=>{


try{


const stats =
await API.get("/dashboard/stats");


setData(stats.data);



const user =
await API.get("/candidate/profile");


setProfile(user.data);



}

catch(err){

console.log(err);

}


};







const autoApply=async()=>{


await API.post(

"/applications/auto-apply"

);


alert("Auto Apply Done 🚀");


loadDashboard();


};







if(!data){


return (

<div className="text-xl">

Loading...

</div>

)

}









return (

<div className="space-y-8">



{/* HEADER */}


<div className="flex justify-between items-center">


<div>


<h1 className="text-4xl font-bold">

🤖 JobPilot AI

</h1>


<p className="text-gray-400">

Your personal AI career assistant

</p>


</div>




<button

onClick={autoApply}

className="
bg-blue-600 
hover:bg-blue-700
px-6
py-3
rounded-xl
flex
gap-2
items-center
"

>

<Rocket/>

Start Auto Apply

</button>



</div>








{/* STATS */}


<div className="grid grid-cols-4 gap-5">



<div className="bg-slate-900 p-6 rounded-2xl border border-slate-700">

<Brain/>

<h2 className="text-3xl font-bold">

{profile?.resume_score || 0}%

</h2>

<p>Resume Score</p>

</div>





<div className="bg-slate-900 p-6 rounded-2xl border border-slate-700">

<Briefcase/>

<h2 className="text-3xl font-bold">

{data.totalApplications}

</h2>

<p>Total Applications</p>

</div>





<div className="bg-slate-900 p-6 rounded-2xl border border-slate-700">

<CheckCircle/>

<h2 className="text-3xl font-bold">

{data.applied}

</h2>

<p>Applied</p>

</div>





<div className="bg-slate-900 p-6 rounded-2xl border border-slate-700">

<XCircle/>

<h2 className="text-3xl font-bold">

{data.rejected}

</h2>

<p>Rejected</p>

</div>


</div>








{/* MAIN GRID */}


<div className="grid grid-cols-2 gap-8">



<div className="
bg-slate-900
rounded-2xl
p-6
border
border-slate-700
">


<h2 className="text-2xl mb-5">

📄 Resume Upload

</h2>


<ResumeUpload

onUpload={loadDashboard}

/>


</div>








{

profile &&


<div className="
bg-slate-900
rounded-2xl
p-6
border
border-slate-700
">


<h2 className="text-2xl">

👤 {profile.name}

</h2>



<p className="text-gray-400 mt-2">

{profile.experience_level}

</p>




<h3 className="mt-5 mb-3">

🔥 Skills

</h3>




<div className="flex flex-wrap gap-3">


{

profile.skills &&

Object.values(profile.skills)

.flat()

.slice(0,10)

.map(skill=>(


<span

className="
px-4
py-2
bg-slate-800
rounded-full
"

key={skill}

>

{skill}

</span>


))

}


</div>





<h3 className="mt-5">

🎯 Recommended

</h3>


<p>

{profile.recommended_jobs?.[0]}

</p>




</div>


}


</div>








{/* APPLICATION TABLE */}



<div className="
bg-slate-900
rounded-2xl
p-6
border
border-slate-700
">


<h2 className="text-2xl mb-5">

Recent Applications

</h2>



<table className="w-full">


<thead>

<tr className="text-gray-400">

<th>Company</th>

<th>Role</th>

<th>Status</th>

<th>Score</th>

</tr>

</thead>





<tbody>


{

data.latestApplications?.map(app=>(


<tr

key={app._id}

className="border-t border-slate-700"

>


<td className="p-3">

{app.company}

</td>



<td>

{app.role}

</td>



<td>

{app.status}

</td>



<td>

{app.matchScore}%

</td>


</tr>


))

}



</tbody>


</table>


</div>




</div>

)

}



export default Dashboard;