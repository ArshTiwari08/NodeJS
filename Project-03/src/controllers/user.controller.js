import User from "../models/user.model.js";

const newUser = async (req, res) => {
    try {
        const {
            first_name,
            last_name,
            email,
            gender,
            job_title
        } = req.body;

        const user = await User.create({
            first_name,
            last_name,
            email,
            gender,
            jobTitle: job_title
        });

        return res.redirect("/api/users/getAllUser");

    } catch (error) {
        console.log(error);
        return res.status(500).send("Internal Server Error");
    }
};

const getUser = async (req, res) => {
    try {
        const { id } = req.params;

        const existingUser = await User.findById(id);

        if (!existingUser) {
            return res.status(404).json({
                message: "User does not exist in the database"
            });
        }

        return res.status(200).json({
            message: "User fetched successfully",
            user: existingUser
        });

    } catch (error) {
        return res.status(500).json({
            message: "Internal server error",
            error: error.message
        });
    }
};

const updateUser = async (req, res) => {
    try {
        const { id } = req.params;

        const { first_name, last_name, email, gender, job_title } = req.body;

        const updatedUser = await User.findByIdAndUpdate(
            id,
            {
                first_name,
                last_name,
                email,
                gender,
                jobTitle: job_title
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedUser) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        return res.status(200).json({
            message: "User updated successfully",
            user: updatedUser
        });

    } catch (error) {
        return res.status(500).json({
            message: "Error updating user",
            error: error.message
        });
    }
};

const getAllUser = async (req, res) => {
    try {
        const availableUser = await User.find({});

        return res.render("users", {
            title: "User Dashboard",
            totalUsers: availableUser.length,
            users: availableUser
        });

    } catch (error) {
        return res.status(500).send("Internal Server Error");
    }
};

const deleteUser = async (req, res) => {
    try {
        const { id } = req.params;

        const existingUser = await User.findByIdAndDelete(id);

        if (!existingUser) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        return res.status(200).json({
            message: "User information deleted successfully",
            user: existingUser
        });

    } catch (error) {
        return res.status(500).json({
            message: "Internal server error",
            error: error.message
        });
    }
};

export { newUser,getUser, updateUser,getAllUser,deleteUser};