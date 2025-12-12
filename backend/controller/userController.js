import User from "../models/user.js";

export const addUser = async (req, res) => {
  try {
    const { name, email, age, password, address } = req.body;

    const user = new User({
      name,
      email,
      age,
      password,
      address,
    });

    await user.save();
    return res.json({ message: "User Created Successfully" });
  } catch (err) {
    return res.status(500).json({ error: "Server Error", details: err.message });
  }
};

export const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, age, password, address } = req.body;

    if (!id) return res.status(400).json({ error: "User ID is required" });

    const updatedUser = await User.findByIdAndUpdate(
      id,
      { name, email, age, password, address },
      { new: true }
    );

    if (!updatedUser) return res.status(404).json({ error: "User not found" });

    return res.json({ message: "User Updated Successfully", updatedUser });
  } catch (err) {
    return res.status(500).json({ error: "Server Error", details: err.message });
  }
};

export const listUsers = async (req, res) => {
  try {
    const users = await User.find();
    return res.json({ users });
  } catch (err) {
    return res.status(500).json({ error: "Server Error", details: err.message });
  }
};

export const getUser = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) return res.status(400).json({ error: "User ID is required" });

    const user = await User.findById(id);

    if (!user) return res.status(404).json({ error: "User not found" });

    return res.json({ user });
  } catch (err) {
    return res.status(500).json({ error: "Server Error", details: err.message });
  }
};

export const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) return res.status(400).json({ error: "User ID is required" });

    const deleted = await User.findByIdAndDelete(id);

    if (!deleted) return res.status(404).json({ error: "User not found" });

    return res.json({ message: "User Deleted Successfully" });
  } catch (err) {
    return res.status(500).json({ error: "Server Error", details: err.message });
  }
};
