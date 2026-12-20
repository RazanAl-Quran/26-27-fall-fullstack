import express from "express";
import pgclient from "../db.js";

const userRoutes = express.Router();


// localhost:5000/api/users/ >> GET
userRoutes.get('/',  async (req, res) => {
  // get users from DB
  let users = await pgclient.query("SELECT * FROM users");
  res.json(users.rows);
})


// localhost:5000//api/users/ >> POST
// body ({ id: 1, name: "mhmd", age: 49 })
userRoutes.post("/", async (req, res) => {
  console.log(req.body);
  
  const { name, age } = req.body.newUser;
  console.log({name});
  console.log({age});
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
userRoutes.get("/:id", async (req, res) => {
  try {
    const result = await pgclient.query("SELECT * FROM users WHERE id = $1", [req.params.id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ message: "User not found" });
    }
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: "Internal server error" });
  }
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


// localhost:5000//api/users/:id >> PUT
// body ({ id: 1, name: "mhmd", age: 52 })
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
