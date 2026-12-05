import express, { json } from "express"
import users from "./MOCK_DATA.json" with { type: "json" }
import fs from "fs/promises";

const PORT = 3000
const app = express()
app.use(json())
// middlewares
app.use(express.urlencoded({extended:false}))
app.use(async (req, res, next) => {
    try {
        await fs.appendFile(
            "./log.txt",
            `${Date.now()} :${req.ip} ${req.method} : ${req.path}\n`
        );

        next();
    } catch (error) {
        next(error);
    }
});

// routes
app.get('/',(req,res)=>{
    return res.send("Server Working properly")
})
app.get('/user', (req, res) => {
    const html = `
        <ul>
            ${users.map(user => `<li>${user.first_name}</li>`).join("")}
        </ul>
    `;
    res.send(html);
});

app.get('/api/user',(req,res)=>{
    res.setHeader('X-myName',"Ankush tiwari") // always try to add X in custom header
    return res.json(users)
})

app.route('/api/user/:id')
.get((req,res)=>{
    const id = Number(req.params.id);
    const user = users.find((user) => user.id === id);
    if(!user){
        return res.status(404).json({
            error : "user not found"
        })
    }
    return res.json(user);
})
.patch(async (req, res) => {
    const id = Number(req.params.id);
    const body = req.body;
    const user = users.find((user) => user.id === id);
    if (!user) {
        return res.status(404).json({
            message: "User not found"
        });
    }
    user.first_name = body.first_name ?? user.first_name;
    user.last_name = body.last_name ?? user.last_name;
    user.email = body.email ?? user.email;
    user.gender = body.gender ?? user.gender;
    user.job_title = body.job_title ?? user.job_title;

    try {
        await fs.writeFile(
            "./MOCK_DATA.json",
            JSON.stringify(users, null, 2)
        );

        return res.status(200).json({
            status: "success",
            message: "Information updated successfully",
            user: user
        });
    } catch (error) {
        return res.status(500).json({
            message: "Error updating user"
        });
    }
})
.delete(async (req, res) => {
    try {
        const id = Number(req.params.id);
        const user = users.find((user) => user.id === id);
        if (!user) {
            return res.status(404).json({
                status: "error",
                message: "User not found"
            });
        }
        users.splice(users.indexOf(user), 1);
        await fs.writeFile(
            "./MOCK_DATA.json",
            JSON.stringify(users, null, 2)
        );
        return res.status(200).json({
            status: "success",
            message: "User deleted successfully"
        });
    } catch (error) {
        return res.status(500).json({
            message: "Something went wrong"
        });
    }
});

app.post('/api/users',(req,res)=>{
    const body = req.body;
    const newUser = {...body,id: users.length + 1};
    users.push(newUser);
        fs.writeFile("MOCK_DATA.json", JSON.stringify(users), (err) => {
        if (err) {
            return res.status(500).json({
                status: "error",
                message: "Something went wrong"
            });
        }
        return res.status(201).json({
            status: "success",
            message: "User Created Successfully",
            id: newUser.id
        });
    });
})

app.listen(PORT ||3000,()=>{
    console.log(`server runing on port ${PORT}!!`)
})