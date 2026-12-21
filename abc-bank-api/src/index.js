const express = require("express");
const app = express();
app.use(express.json());
require('dotenv').config();

let accounts = [{ id: 1, customerName: "Rahul Sharma", balance: 5000 }];
let nextId = 2;

app.get("/api/accounts", (req, res) => res.json(accounts));

//api/accounts/2
app.get("/api/accounts/:id", (req, res) => {
  
  //search by id  
  const account = accounts.find(a => a.id === Number(req.params.id));
  
  if (!account) return res.status(404).json({ message: "Account not found" });
  console.log(process.env.DB_URL)
  res.json(account);
});

// /api/account + body+ Post
app.post("/api/accounts", (req, res) => {    
  const { customerName, balance } = req.body;

  if (!customerName || typeof balance !== "number" || balance < 0) {
    return res.status(400).json({ message: "Invalid account data" });
  }

  const account = { id: nextId++, customerName, balance };

  accounts.push(account);

  res.status(201).json(account);
});

 // /api/account/1 + body+ PUT
app.put("/api/accounts/:id", (req, res) => {

  const account = accounts.find(a => a.id === Number(req.params.id));
  if (!account) return res.status(404).json({ message: "Account not found" });

  account.customerName = req.body.customerName ?? account.customerName;


  account.balance = req.body.balance ?? account.balance;


  res.json(account);


});

//  /api/accounts/1 + DELETE
app.delete("/api/accounts/:id", (req, res) => {
  const index = accounts.findIndex(a => a.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ message: "Account not found" });


  accounts.splice(index, 1); // splice(0,1)

  // [20,30,40,50] // [30,40,50]

  res.status(204).send();
});




app.listen(3000, () => console.log("ABC Bank API running on port 3000"));
