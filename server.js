import express from "express"
import mongoose from 'mongoose'
import dotenv from 'dotenv'
import userSchema from './schema.js'
dotenv.config()

const app = express()

app.use(express.json())

const port = process.env.PORT || 3000



mongoose.connect("mongodb://localhost:27017/newDetails")
    .then(() => console.log("MongoDB Connection Success"))
    .catch(err => console.err("MongoDB Connection Failed", err));


const Details = mongoose.model("Details", userSchema)

app.post('/setting', async (req, res) => {
    try {
        const newUser = new Details(req.body)
        await newUser.save()
    } catch (error) {
        res.status(400).json({ message: error.message })
    }
})


app.get('/', (req, res) => {
    res.send("Hello World!")
})


app.listen(port, () => {
    console.log(`Backend Running on PORT:${port}`)
})