const express = require("express");

const router = express.Router();


const {
    saveApplication,
    getApplications,
    autoApply,
    sendManualMail
} = require(
    "../controllers/applicationController"
);


// save application
router.post(
    "/",
    saveApplication
);


// get all applications
router.get(
    "/",
    getApplications
);


// auto apply jobs
router.post(
    "/auto-apply",
    autoApply
);
router.post(

"/send-mail",

sendManualMail

);

module.exports = router;