import mongoose, { Schema } from "mongoose";

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true,
        minlength: 3,
        maxlength: 30

    },
    hashPassword: {
        type: String,
        required: true

    },
    email: {
        type: String,
        required: true,
        unique: true, 
        trim: true,
        lowercase: true

    },
    displayName: {
        type: String,
        required: true,
        trim: true
    }
    
    },{
        timestamps: true,

    })


const  User = mongoose.model("User", userSchema);

export default User;