const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({

  name: String,

  email: {
    type: String,
    unique: true
  },

  password: String,

  role: {
    type: String,
    enum: [
      "SUPER_ADMIN",
      "ACADEMIC_ADMIN",
      "STUDENT_ADMIN",
      "FINANCE_ADMIN",
      "OPERATIONS_ADMIN",
      "TEACHER",
      "STUDENT"
    ]
  }

});

module.exports = mongoose.model("User", userSchema);