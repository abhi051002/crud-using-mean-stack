import mongoose from "mongoose";

const connectDB = async () => {
  try {
    mongoose.connection.on("connected", () => {
      console.log("DB Connected");
    });
    await mongoose.connect(process.env.MONGODB_URI, {
      dbName: "UserDB",
    });
  } catch (error) {
    console.error(error);
  }
};

export default connectDB;
