
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { 
    type: String, 
    required: true 
  },
  email: { 
    type: String,
    required: true
  },
  password: { 
    type: String,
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