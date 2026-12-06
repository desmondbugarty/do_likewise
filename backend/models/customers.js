import mongoose from "mongoose";
import bcrypt from "bcrypt";

const customerSchema = new mongoose.Schema({

  
    name: {
        type: String,
        required: [true, "please provide a name"],
    },
    email: {
        type: String,
        required: [true, "Please provide an email"],
        unique: true,
        lowercase: true,
        trim: true
    }, 

    password: {
        type: String,
        required: [true, "password required"],
        unique: [true, "upper and lowercase"],
        select: false

    },

    phoneNumber: {
        type: Number,
        required: [true,"Contact No."],
        unique: [true],
        select: false

    },

    location: {
        type: String,
        required: true
    },

    role: {
        type: String,
        enum: ["admin", "customer"],
        default: "customer"
    },
},{
        timestamps: true
    
});

customerSchema.pre("save", async function () {

    if (!this.isModified("password")) {
        return;
    
    }
    this.password = await bcrypt.hash(this.password, 12);
});

customerSchema.methods.comparePassword = async function (customerPassword){
    return bcrypt.compare(customerPassword, this.password);
}

const Customer = mongoose.model("Customer", customerSchema);

export default Customer;