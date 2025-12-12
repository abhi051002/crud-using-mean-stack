import express from "express";
import "dotenv/config";
import connectDB from "./config/connectDB.js";
import { addUser, deleteUser, getUser, listUsers, updateUser } from "./controller/userController.js";
import cors from "cors";

const app = express();

app.use(express.json());
app.use(cors());

connectDB();
const PORT = 3000;

app.get("/", (req, res) => {
  res.send("API Working");
});

app.post("/users", addUser);
app.put("/user/:id", updateUser);
app.delete("/delete-user/:id", deleteUser);
app.get("/user-list", listUsers);
app.get("/user-detail/:id", getUser);

app.listen(PORT, () => {
  console.log(`App Listening to port ${PORT}`);
});
