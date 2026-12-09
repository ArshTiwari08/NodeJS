import express from "express";
import router from "./routes/url.routes.js";
import connectDB from "./db.js";
import userRoutes from "./routes/user.routes.js";

const app = express();

const PORT = 8001;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// EJS Configuration
app.set("view engine", "ejs");

// Routes
app.use("/url", router);
app.use("/user", userRoutes);

// Home Route
app.get("/", (req, res) => {
    return res.render("home");
});

// Database connection and server startup
connectDB()
    .then(() => {
        app.listen(PORT, () => {
            console.log(`Server started on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.log("Database connection failed:", error);
    });