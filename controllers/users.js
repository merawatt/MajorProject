const User = require("../models/user.js");
const argon2 = require("argon2");

module.exports.signupForm = (req, res) => {
    res.render("users/signup.ejs");
  }; 

 module.exports.signup = async (req, res) => {
    console.log("Signup controller called");
    console.log("Request body:", req.body);
    console.log("Request method:", req.method);
    console.log("Request URL:", req.url);
    
    let { username, password, email } = req.body;
    
    console.log("Extracted data:", { username, email, password: password ? '[HIDDEN]' : 'undefined' });

    try {
      const existingEmail = await User.findOne({ email });
      if (existingEmail) {
        req.flash("error", "Email is already registered!");
        return res.redirect("/signup");
      }

      const existingUsername = await User.findOne({ username });
      if (existingUsername) {
        req.flash("error", "Username is already taken!");
        return res.redirect("/signup");
      }

      // Hash the password
      const hashedPassword = await argon2.hash(password);
      const user = new User({ username, email, password: hashedPassword });

      await user.save();
      req.login(user, (err) => {
        if (err) {
          return next(err);
        }

        req.flash("success", "Welcome to projectdb!");
        res.redirect("/listings");
      });
    } catch (error) {
      console.error("Error registering user:", error);
      req.flash("error", "Something went wrong. Please try again!");
      res.redirect("/signup");
    }
  }; 

module.exports.loginForm = (req, res) => {
    res.render("users/login.ejs");
  };

  module.exports.login = async (req, res) => {
    req.flash("success", "Welcome back!");
    res.redirect(res.locals.redirectUrl || "/listings");
  };

  module.exports.logout  = (req, res, next) => {
    req.logout((err) => {
      if (err) {
        return next(err);
      }
      req.flash("success", "Logged Out!");
      res.redirect("/listings");
    });
  };