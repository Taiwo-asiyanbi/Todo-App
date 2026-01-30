
const express = require('express');
const router = express.Router();
const passport = require('passport');
const User = require('../models/user');


// Signup route
router.get('/signup', (req, res) => {
     console.log("Signup GET route hit");
  res.render('signup');
});




router.post('/signup', async (req, res) => {
    // console.log("Incoming body:", req.body); 
  const { username, password } = req.body;

  try {
    // Check if user already exists
    const existingUser = await User.findOne({ username });
    if (existingUser) {
      return res.status(400).send('User already exists');
    }

    // Create new user
    const newUser = new User({ username, password });
    await newUser.save();

    res.status(201).send('User registered successfully');
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

// Login route
router.post('/login', passport.authenticate('local', {
  successRedirect: '/tasks',   // Redirect to tasks after login
  failureRedirect: '/auth/login', // Redirect back on failure
  failureFlash: false
}));

router.get('/login', (req, res) => {
  res.render('login');
});

// Logout route
router.get('/logout', (req, res) => {
  req.logout(err => {
    if (err) {
      return res.status(500).send('Error logging out');
    }
    res.redirect('/');
  });
});

module.exports = router;
