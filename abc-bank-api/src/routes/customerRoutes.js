const express = require('express')
const router = express.Router();
const { createCustomer, getCustomers, getCustomerById, updateCustomer, deleteCustomer } = require("../controllers/customerController");


//localhost:3000 => createCustomer ( saving /insert task)
router.post("/", createCustomer) // api/customers => createCustomer
router.get("/",getCustomers)
router.get("/:id",getCustomerById)
router.put("/:id",updateCustomer)
router.delete("/:id",deleteCustomer)


module.exports = router