import express from "express";
import router from "./src/routes/user.route.js";

const app = express();
app.use(express.urlencoded({extended:false}))
app.use(express.json())

app.get("/", (req, res) => {
    res.send("<h1>Your server is working properly</h1>");
});

app.use("/api/users",router);

export default app;