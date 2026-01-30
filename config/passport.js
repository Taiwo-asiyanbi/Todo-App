
const LocalStrategy = require('passport-local').Strategy;
const bcrypt = require('bcrypt');
const User = require('../models/user'); // Import User model

module.exports = function(passport) {
  // Local strategy for username + password
  passport.use(
    new LocalStrategy({ usernameField: 'username' }, async (username, password, done) => {
        console.log("Login attempt:", username);
      try {
        // Find user by username
        const user = await User.findOne({ username: username });
        if (!user) {
            console.log("User not found");
          return done(null, false, { message: 'No user found' });
        }

        // Match password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            console.log("Password mismatch");
          return done(null, false, { message: 'Incorrect password' });
        }
        console.log("Login successful");

        return done(null, user);
      } catch (err) {
        return done(err);
      }
    })
  );

  // Serialize user (store user ID in session)
  passport.serializeUser((user, done) => {
    done(null, user.id);
  });

  // Deserialize user (retrieve user by ID from session)
  passport.deserializeUser(async (id, done) => {
    try {
      const user = await User.findById(id);
      done(null, user);
    } catch (err) {
      done(err);
    }
  });
};




  