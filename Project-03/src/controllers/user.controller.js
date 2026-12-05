import User from "../models/user.model.js";

const newUser = async(req,res)=>{
    try {
        const { first_name, last_name, email, gender, job_title } = req.body;
        if (!first_name || !last_name || !email || !gender || !job_title) {
            return res.status(400).json({
                message: "All  fields must be required"
            });
        }
        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(409).json({
                message: "User already exists"
            });
        }

        const user = await User.create({
            first_name,
            last_name,
            email,
            gender,
            jobTitle: job_title
        });

        return res.status(201).json({
            message: "User created successfully",
            user
        });
    } catch (error) {
        return res.status(500).json({
            message: "Internal server error",
            error: error.message
        });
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

        if (availableUser.length === 0) {
            return res.status(404).json({
                message: "Users not found"
            });
        }

        return res.status(200).json({
            message: "Users fetched successfully",
            totalUsers: availableUser.length,
            user : availableUser
            // users: availableUser.map((user)=>`${user.first_name}`)
        });

    } catch (error) {
        return res.status(500).json({
            message: "Internal server error",
            error: error.message
        });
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