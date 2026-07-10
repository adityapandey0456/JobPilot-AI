const router =
require("express").Router();



const {

syncReplies

}=require(

"../controllers/replyController"

);





router.get(

"/sync",

syncReplies

);





module.exports = router;