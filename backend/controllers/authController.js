const jwt = require("jsonwebtoken");

// FIXED ADMIN LOGIN
const loginAdmin = async (req, res) => {
  try {

    const { email, password } = req.body;

    // ONLY ONE ALLOWED USER
    const ADMIN_EMAIL = "malaikaa7474@gmail.com";
    const ADMIN_PASSWORD = "MalaikaPortfolio51214";

    if (email !== ADMIN_EMAIL || password !== ADMIN_PASSWORD) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { email },
      "secretkey",
      { expiresIn: "1d" }
    );

    res.json({ token });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { loginAdmin };