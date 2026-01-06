const express = require("express");
const server = express();
const PORT = 3000;

// ___MIDDLEWARE___
server.use(express.json());

// ____CONTROLLERS_____
// login controllers
const loginController = (req, res) => {
  const { userName, password } = req.body;
  if (!userName || !password) {
    return res
      .status(400)
      .json({ message: "both user name and password are required" });
  }
  if (password.length < 6) {
    return res
      .status(400)
      .json({ message: "password must be at least six(6) characters" });
  }
  res
    .status(201)
    .json({ message: `${userName}, you're logged in successfully` });
};

// services controller
const servicesController = (req, res) => {
  res.status(200).json({ message: "Welcome to the Services page" });
};

// routes
// login route
server.post("/login", loginController);

// services route
server.get("/services", servicesController);
// listen
server.listen(PORT, () => {
  console.log(`server is running at port ${PORT}`);
});
