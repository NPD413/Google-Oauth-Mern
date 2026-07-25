const express = require("express");
const passport = require("passport");

const router = express.Router();

// Start Google Login
router.get(
  "/google",
  passport.authenticate("google", {
    scope: ["profile", "email"],
  })
);

// Google Callback
router.get(
  "/google/callback",
  passport.authenticate("google", {
    failureRedirect: "/",
  }),
  (req, res) => {
    res.redirect("http://localhost:5173/dashboard");
  }
);

router.get("/user", (req, res) => {
    if (req.isAuthenticated()) {
        return res.json(req.user);
    }

    return res.status(401).json({
        message: "Not authenticated",
    });
});
router.get("/logout", (req, res, next) => {
  req.logout(function (err) {
    if (err) {
      return next(err);
    }

    res.redirect("http://localhost:5173");
  });
});

module.exports = router;