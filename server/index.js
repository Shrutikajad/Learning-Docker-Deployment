import express from 'express'
import cors from 'cors'

const app= express()

app.use(express.json())
app.use(cors({
    origin:[
        "http://localhost:5174",
        "http://localhost:5173",
        "http://localhost:3000",//prod url 
        //"http://localhost:4000",
    ],
    credentials:true,
}))

app.get('/api/message',(req,res)=>{
    res.json({message:"Hello from server"})
})

app.listen(3000,()=>{
    console.log('Server is runing on Port: 3000');
})