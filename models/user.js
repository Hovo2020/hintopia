import mongoose from "mongoose";

import { Schema, model, models } from 'mongoose';

const UserSchema = new Schema({
    email: {
        type: String,
        unique: true,
        required: [true, 'Email is required'],
    },
    username: {
        type: String,
        required: [true, 'Username is required'],
        match: [/^[a-zA-Z0-9_]+$/, 'Username can only contain letters, numbers, and underscores'],
    },
    image: {
        type: String,
        required: [true, 'Image URL is required'],
    },
}, { timestamps: true });

const User = mongoose.models?.User || model('User', UserSchema);

export default User;
