import express from "express";
import router from "./src/routes/user.route.js";
import path from "path"
import logReqRes from "./src/middleware/index.js";

const app = express();
app.use(express.urlencoded({extended:false}))
app.use(express.json())

// app.use(logReqRes("log.txt"));
app.set("view engine", "ejs");


app.get("/", (req, res) => {
    res.send("<h1>Your server is working properly</h1>");
});

app.use("/api/users",router);

export default app;