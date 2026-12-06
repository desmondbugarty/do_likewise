import mongoose from "mongoose";

const ordersSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },

    paymentStatus: {
        type: String,
        required: true,

    },

    price: {
        type: Number,
        required: true,
    },

    totalAmount: {
        type: Number,
        required: true,
    },

    quantity: {
        type: Number,
        required: true,
        default: 1,
    },

    status: {
        type: String,
        default: "pending",
    },
},
{
    timestamps: true


});

const Orders = mongoose.model("Orders", ordersSchema);

export default Orders;
