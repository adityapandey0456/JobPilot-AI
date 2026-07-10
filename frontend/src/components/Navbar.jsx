import {

Link

} from "react-router-dom";


import {

LayoutDashboard,

FileText,

Briefcase,

Send

} from "lucide-react";

import {
BarChart3,Bot
} from "lucide-react";

function Navbar(){


const menu=[

{
name:"Dashboard",
path:"/",
icon:<LayoutDashboard/>
},

{
name:"Resume",
path:"/resume",
icon:<FileText/>
},

{
name:"Jobs",
path:"/jobs",
icon:<Briefcase/>
},

{
name:"Applications",
path:"/applications",
icon:<Send/>
},
{
name:"Analytics",
path:"/analytics",
icon:<BarChart3/>
},
{
name:"AI Assistant",
path:"/assistant",
icon:<Bot/>
}

];




return(

<div className="w-64 h-screen fixed left-0 top-0 bg-slate-950 border-r border-slate-800 p-5">


<h1 className="text-2xl font-bold mb-10">

🚀 JobPilot

</h1>




{

menu.map(item=>(


<Link

key={item.name}

to={item.path}

className="flex gap-3 items-center p-3 mb-3 rounded-xl hover:bg-blue-600 transition"

>


{item.icon}


<span>

{item.name}

</span>


</Link>


))

}


</div>


)

}


export default Navbar;