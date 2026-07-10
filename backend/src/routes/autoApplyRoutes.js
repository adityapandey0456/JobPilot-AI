const express =
require("express");


const router =
express.Router();



const {

autoApply

}=require(

"../controllers/autoApplyController"

);



router.post(

"/",

autoApply

);



module.exports =
router;