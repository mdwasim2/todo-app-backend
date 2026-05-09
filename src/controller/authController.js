const { registerUser, loginUser } = require("../service/authService");

const register = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({
        message: "username, email and password are required",
      });
    }

    const authData = await registerUser({ username, email, password });

    return res.status(201).json({
      message: "User registered successfully",
      data: authData,
    });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "email and password are required",
      });
    }

    const authData = await loginUser({ email, password });

    return res.status(200).json({
      message: "Login successful",
      data: authData,
    });
  } catch (error) {
    return res.status(401).json({ message: error.message });
  }
};

module.exports = {
  register,
  login,
};
