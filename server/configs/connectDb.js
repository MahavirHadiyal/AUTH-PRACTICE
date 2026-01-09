
import mongoose from "mongoose";

const connectDB = async() => {

    try {
        mongoose.connection.on('connected', () => console.log("connected successfully"));
        await mongoose.connect("mongodb://localhost:27017/AUTHDETAILS");
    } catch (error) {

        console.log("not connected")

    }

}

export default connectDB