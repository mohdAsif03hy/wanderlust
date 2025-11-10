const User = require("../models/user");










// render signup form
module.exports.renderSignupForm = (req, res) => {
  res.render("users/signup.ejs");
};


// POSt for sign up
module.exports.singup = async (req, res) => {
  try {
    let { username, email, password } = req.body;
    const newUser = new User({ email, username });
    const registeredUser = await User.register(newUser, password);
    //   console.log(registeredUser);
    req.login(registeredUser, (err) => {
      if (err) {
        return next(err);
      }
      req.flash("success", "Welcome to Wanderlust!");
      res.redirect("/listings");
    });
  } catch (e) {
    req.flash("error", e.message);
    res.redirect("/signup");
  }
};
//   login form
module.exports.renderLoginForm = ( req, res) => {
  res.render("users/login.ejs");
};

// login
module.exports.login = async (req, res) => {
  req.flash("success", "Again Welcome to Wanderlust!");
  const redirectUrl =  await res.locals.redirectUrl || "/listings";
  res.redirect(redirectUrl);
};


// logout
module.exports.logout = (req, res, next) => {
  req.logout((err) => {
    if (err) {
      return next(err);
    }
    req.flash("error", "Your are logged out now!");
    res.redirect("/listings");
  });
};
