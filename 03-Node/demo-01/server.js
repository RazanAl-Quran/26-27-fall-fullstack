import express from "express";
import dotenv from "dotenv";
import userRoutes from "./routes/userroutes.js";

const app = express();
dotenv.config();

app.use(express.json());

// const PORT = 5001;
const PORT = process.env.PORT;


// localhost:5000/
app.get('/',(request,response)=>{
    response.send('home route')
})

// localhost:5000/test
app.get('/test',(request,res)=>{
    res.send('test route')
})


// localhost:5000/users/allusers
// localhost:5000/users/addusers
app.use("/api/users",userRoutes);

app.use((req,res)=>{
    res.status(404).send({message:'route not found'}) 
})



app.listen(PORT,()=>{
    console.log(`Listening on PORT ${PORT}`);
    
})

