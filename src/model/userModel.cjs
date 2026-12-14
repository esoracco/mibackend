
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { 
    type: String, 
    minlength: 3,
    maxlength: 30,
    required: true 
  },
  email: { 
    type: String,
    required: true
  },
  password: { 
    type: String,
    minlength: 6,
    maxlength: 12,
    required: true
  },
  country: { 
    type: String,
    required: true
  },
  terms: { 
    type: Boolean,
    required: true,
    default: false
  }
});

const User = mongoose.model('User', userSchema);

module.exports = User;