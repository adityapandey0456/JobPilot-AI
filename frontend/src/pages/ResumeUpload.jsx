import { useState } from "react";

import API from "../api/api";

import {

UploadCloud,

FileText,

Brain,

CheckCircle

} from "lucide-react";







function ResumeUpload({onUpload}){



const [file,setFile]=useState(null);

const [loading,setLoading]=useState(false);

const [score,setScore]=useState(null);








const uploadResume = async()=>{



if(!file){


alert(

"Please select resume first"

);


return;


}








try{



setLoading(true);



const formData = new FormData();



formData.append(

"resume",

file

);








const res = await API.post(


"/resume/upload",


formData,


{

headers:{

"Content-Type":

"multipart/form-data"

}

}


);








setScore(

res.data.candidate.resume_score

);






if(onUpload){


onUpload();


}






}

catch(error){



console.log(error);



alert(

"Resume upload failed"

);



}



finally{



setLoading(false);



}



};











return (

<div className="
bg-slate-900
border
border-slate-700
rounded-2xl
p-6
space-y-5
">






<div className="flex gap-3 items-center">


<FileText/>


<h2 className="text-2xl font-bold">

Upload Resume

</h2>


</div>









<label

className="
border-2
border-dashed
border-slate-600
rounded-2xl
h-48
flex
flex-col
items-center
justify-center
cursor-pointer
hover:border-blue-500
transition
"

>





<UploadCloud

size={50}

className="mb-4"

/>







{

file ?


<p className="text-green-400">


{file.name}


</p>



:


<>


<p className="text-lg">


Drop your PDF resume here


</p>



<p className="text-gray-400">


or click to browse


</p>


</>


}








<input

type="file"

accept=".pdf"

hidden

onChange={(e)=>

setFile(

e.target.files[0]

)

}

/>





</label>









<button

onClick={uploadResume}

disabled={loading}

className="
w-full
bg-blue-600
hover:bg-blue-700
py-3
rounded-xl
font-semibold
flex
justify-center
gap-2
"

>



<Brain/>




{

loading ?

"AI analyzing resume..."

:

"Analyze Resume"

}




</button>









{

score &&



<div className="
bg-slate-800
rounded-xl
p-5
flex
items-center
gap-4
"

>



<CheckCircle/>


<div>


<p className="text-gray-400">

Resume Score

</p>


<h2 className="text-3xl font-bold">

{score}%

</h2>



</div>



</div>



}







</div>

)



}





export default ResumeUpload;