import express from "express";
import pgclient from "../db.js";

const userRoutes = express.Router();

// get from DB
// let users = [
//     { id: 1, name: "Alice", age: 25 },
//     { id: 2, name: "Bob", age: 30 }
// ];



// localhost:5000/api/users/ >> GET
userRoutes.get('/', async (req, res) => {
    // get users from DB
    let users = await pgclient.query("SELECT * FROM users");
    res.json(users.rows);
})



// localhost:5000//api/users/ >> POST
// body ({ id: 1, name: "mhmd", age: 49 })

// POST create user
userRoutes.post("/", async (req, res) => {
    // const newUser = { id: Date.now(), ...req.body };
    // or 
    console.log("inside post ");

    // extract the data from the body
    // const newUser = {
    //     name: req.body.name,
    //     age: req.body.age
    // };


    const { name, age } = req.body

    // users.push(newUser);

    try {

        const result = await pgclient.query(
            "INSERT INTO users (name, age) VALUES ($1, $2) RETURNING *",
            [name, age]
        );

        res.status(201).json(result.rows[0]);
    } catch (error) {
        res.json("user has not been added")
    }
});

// get by ID
userRoutes.get("/:id", (req, res) => {
    res.json(req.params.id);
})


// localhost:5000//api/users/:id >> DELETE
userRoutes.delete("/:id", async (req, res) => {
  try {
    const result = await pgclient.query("DELETE FROM users WHERE id = $1 RETURNING *", [req.params.id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ message: "User not found" });
    }
    res.json({ message: "User deleted", user: result.rows[0] });
  } catch (err) {
    res.status(500).json({ error: "Internal server error" });
  }
});

userRoutes.put("/:id", async (req, res) => {
  const { name, age } = req.body;
  try {
    const result = await pgclient.query(
      "UPDATE users SET name = $1, age = $2 WHERE id = $3 RETURNING *",
      [name, age, req.params.id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ message: "User not found" });
    }
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: "Internal server error" });
  }
});

export default userRoutes;
