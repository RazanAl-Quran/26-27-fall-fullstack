import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import userRoutes from "./routes/userroutes.js";
import pgclient from "./db.js";

const app = express();
dotenv.config();


// middleware
app.use(express.json());
app.use(cors({}));

// const PORT = 5001;
const PORT = process.env.PORT;


// localhost:5000/
app.get('/', (request, response) => {
    response.send('home route')
})

// localhost:5000/test
app.get('/test', (request, res) => {
    res.send('test route')
})


// localhost:5000/api/users/ >> get
// localhost:5000/api/users/ >> post
app.use("/api/users", userRoutes);

app.use((req, res) => {
    res.status(404).send({ message: 'route not found' })
})


pgclient.connect().then(() => {
    app.listen(PORT, () => {
        console.log(`Listening on PORT ${PORT}`);

    })

})

