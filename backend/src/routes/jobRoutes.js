const express =
require("express");


const router =
express.Router();


const {

fetchJobs,

getJobs

}=require(

"../controllers/jobController"

);




router.get(

"/fetch",

fetchJobs

);



router.get(

"/",

getJobs

);



module.exports =
router;