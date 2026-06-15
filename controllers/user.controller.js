const User = require("../models/user.model");

const createUser = async (req, res) => {
  try {
    if (!req.body.email) {
      return res.status(400).json({ message: "email is required" });
    }
    const user = await User.create(req.body);
    res.status(201).json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createUser };
