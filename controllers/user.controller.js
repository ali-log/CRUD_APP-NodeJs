const User = require("../models/user.model");

// BUG: no email validation before calling User.create.
// A request missing `email` causes Mongoose to throw a ValidationError
// which is caught here and returned as 500 instead of 400.
const createUser = async (req, res) => {
  try {
    const user = await User.create(req.body);
    res.status(201).json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createUser };
