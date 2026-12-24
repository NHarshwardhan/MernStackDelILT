require("dotenv").config();

const jwt = require("jsonwebtoken");

const user = {
    id: "675abc123456789012345678",
    email: "rahul@gmail.com",
    role: "student"
};

const token = jwt.sign(
    user,
    process.env.JWT_SECRET,
    {
        expiresIn: "15m"
    }
);

try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log("Token Verified Successfully");
    console.log(decoded);
} catch (error) {
    console.log("Invalid Token");
}