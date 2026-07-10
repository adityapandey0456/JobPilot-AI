const router =
require("express").Router();



const {

chatWithAI,

clearChat

}=require(

"../controllers/chatController"

);




router.post(

"/",

chatWithAI

);




router.delete(

"/clear",

clearChat

);



module.exports = router;