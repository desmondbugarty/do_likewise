import mongoose from "mongoose";

const conectionDB = async () => {

    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("database connected");

    } catch (error) {
        console.error (error.message);
        process.exit(1);
    }
}

export default conectionDB;