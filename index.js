const express = require("express");
const path = require("path");
const { connectMongoDB } = require("./connect");

const router = require("./routes/url");
const staticroute = require("./routes/staticroute");
const userroute=require("./routes/user");
const cookieParser=require("cookie-parser");
const URL = require("./models/url");
const{checkForAuthentication,restrictTo} =require("./middleware/auth");

const port = 8001;
const app = express();
  

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(checkForAuthentication);

app.set("view engine", "ejs");
app.set("views",path.resolve("./views"));

app.use("/url",restrictTo(["Normal","Admin"]), router);
app.use("/",staticroute);
app.use("/user",userroute);

connectMongoDB("mongodb://127.0.0.1:27017/urlShortener")
  .then(() => console.log("mongodb connected"))
  .catch((err) => console.log("error in connection", err));

app.listen(port, () => console.log(`server started at port:${port}`));
