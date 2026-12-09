import express from "express";

const userRoutes = express.Router();

// get from DB
let users = [
    { id: 1, name: "Alice", age: 25 },
    { id: 2, name: "Bob", age: 30 }
];



// localhost:5000/api/users/ >> GET
userRoutes.get('/',(req,res)=>{
    // get users from DB
    res.json(users);
})

// localhost:5000/adduser >> POST
// body ({ id: 1, name: "mhmd", age: 49 })

// localhost:5000/api/users/ >> POST
userRoutes.post('/',(req,res)=>{
    // get users data from request (body)
    // send insert to add user to DB
    res.json("user has been added");
})

export default userRoutes;
