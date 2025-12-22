import mongoose from "mongoose";

const OrderSchema = new mongoose.Schema({

    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
    },
    itemNumber: {
        type: Number,
        required: true,
    },
    status: {
        type: String,
        enum: ["Pending", "Confirmed", "Shipped", "Cancel", "Delivered"],
        default: "Pending",
    },

},{timestamps: true});

export const Order = mongoose.model("Order", OrderSchema);