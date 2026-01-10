import mongoose from 'mongoose'

const userSchema = new mongoose.Schema({
    details:{
        type:String
    }
})



export default userSchema

