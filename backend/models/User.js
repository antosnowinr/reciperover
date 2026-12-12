import mongoose from 'mongoose'

const userSchema = new mongoose.Schema({
    name:{
        type: String,
        required: true,
        minlength: 2
    },
    email:{
        type: String, 
        required: true,
        unique: true, 
        match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    },
    password:{
        type: String, 
        required: true, 
        minlength: 8
    },
    role:{
        type: String, 
        enum: ['user', 'admin'],
        default: 'user'
    }
})

export default mongoose.model('User', userSchema)