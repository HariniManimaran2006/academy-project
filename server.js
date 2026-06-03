const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Demo Login API
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: "Email and Password are required"
    });
  }

  // Demo credentials
  if (
    email === "nagarubini2006@gmail.com" &&
    password === "123456"
  ) {
    return res.json({
      success: true,
      message: "Login Successful"
    });
  }

  res.status(401).json({
    success: false,
    message: "Invalid Credentials"
  });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});