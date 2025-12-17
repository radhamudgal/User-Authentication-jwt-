const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv")
dotenv.config();
//import cookie parser
const cookieParser = require("cookie-parser")

const cors=require("cors");

//app
const Firstroute = require("./routes/firstroute");
  
const authRoute=require("./routes/auth.routes");

//update router

const updateRoute=require("./routes/update.routes");

const app = express();

app.use(cookieParser())

app.use(cors(
    {origin: "http://localhost:5173",
        credentials:true
    },
));

//middleware

app.use(express.json());

//api testing route
app.use("/api", Firstroute);
app.use("/api/auth",authRoute);
app.use("/update",updateRoute);

//connect to db

mongoose.connect(process.env.MONGO_URL).then(() => {
     console.log("Connected to MongoDB");
 }).catch((err)=> console.log(err))

//api end-point

//server

app.listen(process.env.PORT, () => {
    console.log(`Server is running on port ${process.env.PORT}`);
});

