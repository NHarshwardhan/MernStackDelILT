const express = require("express");
const app = express();
app.use(express.json());
require('dotenv').config();
const connectDB = require("./config/db");
const customerRoutes = require("./routes/customerRoutes")
const studentRoutes = require("./routes/studentRoute")
const authRoutes = require("./routes/authRoutes")
const helmet = require('helmet')
const cors= require('cors')

app.use(cors())
app.use(helmet())
connectDB();

app.use("/api/customers" , customerRoutes)
app.use("/api/auth", authRoutes)

// Routes
app.use("/api", studentRoutes);

app.get("/", (req,res)=>{

        res.json({message:'Hello'})
})


app.listen(3000, () => console.log("ABC Bank API running on port 3000"));

