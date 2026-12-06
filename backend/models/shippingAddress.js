import mongoose from "mongoose";

const shippingAddressSchema = new mongoose.Schema({

    street: {
        type: String,
        required: true
    },
    city: {
        type: String,
        required: true
    },
    region: {
        type: String,
        required: true
    },

    phone: {
        type: Number,
        required: true

    },
    email: {
        type: String,
         required: [true, "Please provide an email"],
        unique: true,
        lowercase: true,
        trim: true
    },
},
{ 
    timestamps: true
});

const ShippingAddress = mongoose.model("ShippingAddress", shippingAddressSchema);

export default ShippingAddress;