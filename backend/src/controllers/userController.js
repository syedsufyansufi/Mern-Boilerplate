import User from "../models/User.js";

// @desc   Get all users
// @route  GET /api/users
export const getUsers = async (req, res) => {
  const users = await User.find();
  res.json(users);   // ✅ must be array
};

// @desc   Create a user    
// @route  POST /api/users
export const createUser = async (req, res) => {
  const { name, email } = req.body;
  if (!name || !email) {
    return res.status(400).json({ message: "Name and Email are required" });
  }
  const user = await User.create({ name, email });
  res.status(201).json(user);
};
