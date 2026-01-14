const User = require('../models/user.js');

module.exports.signupForm = (req, res ) => {
    res.render("users/signup.ejs");
}

module.exports.userSignup = async(req, res ) => {
  try {
    let {username, email, password} = req.body;
    const newUser = new User({email, username});
    const registeredUser = await User.register(newUser, password);
    req.login(registeredUser, (err) => {
      if (err) {
        next(err);
      }
      req.flash("success", "Welcome to Airbnb");
      res.redirect("/listings");
    });
  } catch (e) {
    req.flash("error", e.message);
    res.redirect("/signup");
  }
}

module.exports.loginForm = (req, res ) => {
    res.render("users/login.ejs");
}

module.exports.userLogin = async(req, res) => {
    req.flash("success", "Welcome back to Airbnb!");
    let redirectUrl = res.locals.redirectUrl || "/listings";
    res.redirect(redirectUrl);
}

module.exports.userLogout = (req, res ) => {
    req.logout((err) => {
      if(err) {
        return next(err)
      }
      req.flash("success", "Looged you out!");
      res.redirect("/listings");
    });
}