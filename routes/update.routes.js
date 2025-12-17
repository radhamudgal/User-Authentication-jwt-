const express = require('express');

// import update controller

const {updateUsername}=require("../controllers/update.controller");

const router = express.Router();

//update route
//put vs patch

router.patch("/username", updateUsername);

module.exports=router;