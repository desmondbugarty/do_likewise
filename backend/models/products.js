import mongoose from "mongoose";


const productschema = new mongoose.Schema({

    name:{
        type: String,
        required: true,
        trim: true
    },

    price: {
        type: Number,
        required: true,
        min: 0
    },

    description: {
        type: String,
        required: true
    },
    category: {
        type: String,
        required: true
    },
    inStock: {
        type: Boolean,
        default: true
    },

    imageUrl: {
        type: String,
        require: true,
    },

    productId: {
        type: Number,
        required: true,
    },
},
{
    timestamps: true
});

const Product = mongoose.model("Product", productschema);

export default Product;

