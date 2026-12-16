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


// userRoutes.post('/',(req,res)=>{
//     // get users data from request (body)
//     // send insert to add user to DB
//     res.json("user has been added");
// })


// localhost:5000/adduser >> POST
// body ({ id: 1, name: "mhmd", age: 49 })

// POST create user
userRoutes.post("/", (req, res) => {
    // const newUser = { id: Date.now(), ...req.body };
    // or 
    console.log("inside post ");
    
    const newUser = {
        id: Date.now(),
        name: req.body.name,
        age: req.body.age
    };
    console.log(newUser);

    users.push(newUser);
    res.status(201).json(users);
});

// get by ID
userRoutes.get("/:id",(req,res)=>{
    res.json(req.params.id);
})

export default userRoutes;
