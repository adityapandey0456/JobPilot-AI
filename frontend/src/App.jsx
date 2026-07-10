import {

BrowserRouter,

Routes,

Route

} from "react-router-dom";


import Navbar from "./components/Navbar";

import Dashboard from "./pages/Dashboard";

import ResumeUpload from "./pages/ResumeUpload";

import Applications from "./pages/Applications";

import Jobs from "./pages/Jobs";

import Analytics from "./pages/Analytics";

import Assistant from "./pages/Assistant";
function App(){


return(

<BrowserRouter>


<Navbar/>


<div className="ml-64 min-h-screen p-8">


<Routes>


<Route path="/" element={<Dashboard/>}/>


<Route path="/resume" element={<ResumeUpload/>}/>


<Route path="/applications" element={<Applications/>}/>


<Route path="/jobs" element={<Jobs/>}/>
<Route 
path="/analytics" 
element={<Analytics/>}
/>
<Route 
path="/assistant"
element={<Assistant/>}
/>

</Routes>


</div>


</BrowserRouter>


)


}


export default App;