const express = require("express");
const app = express();
app.use(express.json());
require('dotenv').config();
const connectDB = require("./config/db");
const customerRoutes = require("./routes/customerRoutes")
const studentRoutes = require("./routes/studentRoute")
const authRoutes = require("./routes/authRoutes")
const cors= require('cors')

app.use(cors())

connectDB();

app.use("/api/customers" , customerRoutes)
app.use("/api", authRoutes)

// Routes
app.use("/api", studentRoutes);




app.listen(3000, () => console.log("ABC Bank API running on port 3000"));

