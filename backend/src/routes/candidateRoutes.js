const express =
require("express");


const router =
express.Router();


const {

getProfile

}=require(
"../controllers/candidateController"
);



router.get(
"/profile",
getProfile
);



module.exports =
router;