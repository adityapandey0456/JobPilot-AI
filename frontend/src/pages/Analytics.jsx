import { useEffect, useState } from "react";

import API from "../api/api";


import {

Brain,

Briefcase,

TrendingUp,

Lightbulb,

CheckCircle

} from "lucide-react";





function Analytics(){


const [data,setData]=useState(null);




useEffect(()=>{


loadAnalytics();


},[]);






const loadAnalytics=async()=>{


try{


const res =
await API.get(

"/analytics"

);



setData(

res.data

);


}

catch(error){


console.log(error);


}



};






if(!data){


return (

<h1>

Loading Analytics...

</h1>

)


}









return (

<div className="space-y-8">





<div>


<h1 className="text-4xl font-bold">

📊 Career Analytics

</h1>


<p className="text-gray-400">

AI powered career insights

</p>


</div>









{/* TOP CARDS */}


<div className="grid grid-cols-3 gap-6">






<div className="
bg-slate-900
border
border-slate-700
rounded-2xl
p-6
">


<Brain/>


<h2 className="text-4xl mt-3 font-bold">

{data.resumeScore}%

</h2>


<p>

Resume Score

</p>


</div>








<div className="
bg-slate-900
border
border-slate-700
rounded-2xl
p-6
">


<Briefcase/>


<h2 className="text-4xl mt-3 font-bold">

{data.totalApplications}

</h2>


<p>

Applications

</p>


</div>









<div className="
bg-slate-900
border
border-slate-700
rounded-2xl
p-6
">


<TrendingUp/>


<h2 className="text-4xl mt-3 font-bold">

{data.interviewRate}%

</h2>


<p>

Interview Rate

</p>


</div>





</div>











{/* SKILLS */}



<div className="
bg-slate-900
border
border-slate-700
rounded-2xl
p-6
">


<h2 className="text-2xl mb-5">

🔥 Top Skills

</h2>





<div className="flex flex-wrap gap-3">


{


data.topSkills.map(skill=>(


<span

key={skill}

className="
bg-blue-600/20
px-4
py-2
rounded-full
"

>


{skill}


</span>


))


}


</div>




</div>









{/* Suggestions */}



<div className="
bg-slate-900
border
border-slate-700
rounded-2xl
p-6
">



<h2 className="text-2xl mb-5 flex gap-2">

<Lightbulb/>

AI Suggestions

</h2>





{


data.suggestions.map(item=>(


<div

key={item}

className="
flex
gap-3
mb-3
"

>


<CheckCircle/>


<p>

{item}

</p>



</div>


))


}



</div>







</div>

)


}




export default Analytics;