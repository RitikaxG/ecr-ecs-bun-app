import express from "express";
const app = express();
app.use(express.json())

app.get("/",(req,res) => {
    res.send("Hello World")
})

app.get("/health",(req,res) => {
    res.send("Ok")
})

app.listen(3001,()=>{
    console.log("Listening on port 3001")
})