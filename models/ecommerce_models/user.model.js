import mongoose from "mongoose";

const userSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true,
        lowercase: true,
    },
    email: {
        type: String,
        required: true,
        lowercase: true,
    },
    password: {
        type: String,
        required: true,
        minlength: 6
    },
    phoneNumber: {
        type: String,
        required: true,
        minlength: 11,
        maxlength: 11,
    },
    role: {
        type: String,
        enum: ["Admin","User","Clerk"],
        default: "User"
    },
    status: {
        type: String,
        enum: ["active","block"],
        default: "active",
    },

},{timestamps: true});

export const User = mongoose.model("User", userSchema);