// User.js
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

// Define User schema
const UserSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true 

  },
  password: {
    type: String,
    required: true
  }
});



UserSchema.pre('save', async function () {
  if (!this.isModified('password')) return;

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});



// Pre-save hook to hash password before saving
// UserSchema.pre('save', async function(next) {
//   try {
//     // Only hash if password is new or modified
//     if (!this.isModified('password')) return next();

//     // Generate salt and hash password
//     const salt = await bcrypt.genSalt(10);
//     this.password = await bcrypt.hash(this.password, salt);

//     next();
//   } catch (err) {
//     next(err);
//   }
// });

// Method to compare entered password with hashed password
UserSchema.methods.matchPassword = async function(enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('User', UserSchema);
