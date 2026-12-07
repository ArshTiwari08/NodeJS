import express from "express";
import router from "./routes/url.routes.js";
import connectDB from "./db.js";

const app = express();

const PORT = 8001;

// Middleware
app.use(express.json());

// Routes
app.use("/url", router);


app.get("/", (req, res) => {
    return res.send("<h1>Server is running properly</h1>");
});

// Database connection and server startup
connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server started on port ${PORT}`);
    });
}).catch((error) => {
    console.log("Database connection failed:", error);
});