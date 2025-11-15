import { Schema } from "mongoose";
import mongoose from "mongoose";

const passwordschema = new Schema({
    site: {
        type: String,
        required: true,
        trim: true
    },
    username: {
        type: String,
        required: true,
        trim: true
    },
    password: {
        type: String,
        required: true
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user',
        required: true
    }
}, { timestamps: true });

export const Password = mongoose.model("password", passwordschema);
