import mongoose from 'mongoose'

const userSchema = new mongoose.Schema({
    details:{
        name:String
    }
})

export default userSchema

