const express = require("express");
const {logger, validateAccount} = require("./middleware/logger");

const app = express()

// Middleware to parse incoming json data
app.use(express.json())

// use middleware for all -> globally
// app.use(logger)


//localhost:3000/api/accounts
app.get("/api/accounts", (req, res) => {
  res.json({ message: "All bank accounts" });
});

// http request-> localhost:3000/api/accounts/1 => 1 (Route parameter)
app.get("/api/accounts/:id", logger, (req, res) => { 
    const accountId = req.params.id;
    res.json({ message: "Account details", accountId });
});

// POST: localhost:api/accounts + body {customerName, Balance} 
app.post('/api/accounts', validateAccount, (req,res)=>{
     res.json({ message: "Account created successfully"});
})


app.listen(3000,()=>{console.log(`Listening on port 3000`)})
