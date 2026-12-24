const express = require("express");
const { register, login } = require("../controllers/authController");
const authenticateUser = require("../middleware/authMiddleware");
const User = require("../models/User");
const authorizeRoles = require("../middleware/roleMiddleware");
const loginLimiter = require("../middleware/rateLimitMiddleware");



const router = express.Router();

router.post("/register", register);

router.post("/login", loginLimiter, login);

// Secure route
/*
   api/profile + token  =>  /profile -> middleware called (check token is valid) -> next()->
*/
router.get("/profile", authenticateUser , authorizeRoles("admin"), async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);

    if (!user) return res.status(404).json({ message: "User not found" });

    res.status(200).json({
      message: "Profile accessed successfully",
      user: { id: user._id, name: user.name, email: user.email, role: user.role }
    });
  } catch (error) { next(error); }
});

router.get("/dashboard", authenticateUser, authorizeRoles("admin"), (req, res) => {
    res.status(200).json({
      message: "Welcome to Admin Dashboard",
      user: req.user
    });
  }
);


module.exports = router;