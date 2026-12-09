import User from "../models/user.model.js";
import bcrypt from "bcrypt";

// Signup Controller
async function handleUserSignup(req, res) {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).render("signup", {
                error: "All fields are required"
            });
        }

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(409).render("signup", {
                error: "Email already registered"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        await User.create({
            name,
            email,
            password: hashedPassword
        });

        return res.redirect("/login");

    } catch (error) {
        console.log(error);
        return res.status(500).send("Internal Server Error");
    }
}


// Login Controller
async function handleUserLogin(req, res) {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).render("login", {
                error: "User not found"
            });
        }

        const isPasswordCorrect = await bcrypt.compare(
            password,
            user.password
        );

        if (!isPasswordCorrect) {
            return res.status(401).render("login", {
                error: "Invalid password"
            });
        }

        return res.render("home", {
            name: user.name
        });

    } catch (error) {
        console.log(error);
        return res.status(500).send("Internal Server Error");
    }
}


// Logout Controller
async function handleUserLogout(req, res) {
    return res.redirect("/login");
}

export {
    handleUserSignup,
    handleUserLogin,
    handleUserLogout
};