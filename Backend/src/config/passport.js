const passport = require("passport");
const GoogleStrategy = require("passport-google-oauth20").Strategy;
const userModel = require("../model/user.model");
const config = require('../config/config')

console.log("CLIENT ID:", config.GOOGLE_CLIENT_ID);
console.log("CLIENT SECRET:", config.GOOGLE_CLIENT_SECRET);

passport.use(
  new GoogleStrategy(
    {
      clientID: config.GOOGLE_CLIENT_ID,
      clientSecret: config.GOOGLE_CLIENT_SECRET,
      callbackURL:
        "http://localhost:3000/auth/user/google/callback",
    },

    async (accessToken, refreshToken, profile, done) => {
      try {
        const email = profile.emails[0].value;

        let user = await userModel.findOne({ email });

        if (!user) {
          user = await userModel.create({
            fullName: profile.displayName,
            email,
            googleId: profile.id,
          });
        }

        return done(null, user);
      } catch (err) {
        console.log(err);
        return done(err, null);
      }
    }
  )
);

passport.serializeUser((user, done) => {
  done(null, user._id);
});

passport.deserializeUser(async (id, done) => {
  try {
    const user = await userModel.findById(id);

    done(null, user);
  } catch (err) {
    done(err, null);
  }
});

module.exports = passport;