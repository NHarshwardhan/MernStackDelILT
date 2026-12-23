const mongoose = require("mongoose");

const customerSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Customer name is required"],
    minlength: [3, "Name must contain at least 3 characters"]
  },
  email: {
    type: String,
    required: [true, "Email is required"],
    unique: true,
    lowercase: true,
    match: [/^\S+@\S+\.\S+$/, "Invalid email address"]
  },
  phone: {
    type: String,
    required: true,
    match: [/^[0-9]{10}$/, "Phone must contain 10 digits"]
  },
  age: { type: Number, min: [18, "Customer must be at least 18 years old"] },
  city: { type: String, required: true },
  status: {type: String}
});

customerSchema.pre("save", function () {
  this.name = this.name.toUpperCase();
});

customerSchema.post("save", function (doc) {
  console.log("Customer registered:", doc.name);
});
module.exports = mongoose.model("Customer", customerSchema);