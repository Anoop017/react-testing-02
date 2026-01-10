import dotenv from 'dotenv'
dotenv.config()

import express from "express"
import mongoose from 'mongoose'
import cors from 'cors'
import userSchema from './schema.js'

const app = express();
app.use(express.json());
const port = process.env.PORT || 3000

app.use(cors({
    origin: 'http://localhost:5173'
}))


mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB Connection Success"))
    .catch(err => console.error("MongoDB Connection Failed", err));

const Details = mongoose.model("Details", userSchema);

app.post('/settings1', async (req, res) => {
    try {
        const newUser = new Details(req.body)
        await newUser.save()
        res.status(201).json(newUser)
    } catch (error) {
        res.status(400).json({ message: error.message })
    }
});

app.get('/', (req, res) => {
    res.send("Hello World!!!!")
});

app.listen(port, () => {
    console.log(`Backend Running on PORT:${port}`)
});
