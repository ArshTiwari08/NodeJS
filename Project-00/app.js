import express from "express"

const app = express()

app.get('/',(req,res)=>{
    return res.send("Hello from Home page")
})

app.get('/about',(req,res)=>{
    return res.send("Hello from about page")
})

export default app;