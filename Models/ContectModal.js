import mongoose from "mongoose";

const contectSchema = new mongoose.Schema({
    name: { type: String, required: true },
    gmail: { type: String, required: true },
    phone: { type: Number, required: true },
    createdAt: { type: Date, default: Date.now }
})

export const Contect = mongoose.model("Contect", contectSchema) 