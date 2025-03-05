if(process.env.NODE_ENV != " production"){
  require('dotenv').config();
};

const express = require("express");
const app = express();
const path = require("path");
const mongoose = require("mongoose");
const ExpressError = require("./utils/ExpressError");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const session = require("express-session");
const MongoStore = require("connect-mongo");
const flash = require("connect-flash");
const argon2 = require("argon2");
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
const passport = require("passport");
const LocalStrategy = require("passport-local").Strategy;
const User = require("./models/user.js");


const listingRouter = require("./routes/listing.js");
const reviewRouter = require("./routes/review.js");
const userRouter = require("./routes/user.js");

// For deployment phase

// const dbUrl = process.env.ATLASDB_URL;

// async function main() {
//     try {
//         await mongoose.connect(dbUrl); 
//         console.log("Connected to DB");
//     } catch (err) {
//         console.error("MongoDB connection error:", err);
//     }
// }
// main();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected Successfully ");
  } catch (error) {
    console.error("MongoDB Connection Failed ", error);
    process.exit(1); 
  }
};
connectDB();

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.engine("ejs", ejsMate);
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// for deployment phase

// const store = MongoStore.create({
//   mongoUrl: dbUrl,  
//   touchAfter: 24 * 3600,
//   crypto: { 
//     secret: process.env.SECRET},
// }); 

//  For deployment phase

// store.on("error",  (err)=> {
//   console.log("Session Store Error", err);
// });

const sessionConfig = {
  // store, For deployment phase
  secret: process.env.SECRET,
  resave: false,
  saveUninitialized: true,
  cookie: { secure: false ,
    expires: Date.now() + 1000 * 60 * 60 * 24 * 8, maxAge: 1000 * 60 * 60 * 24 * 8, httpOnly: true
  }, 
}

app.use(session(sessionConfig));
app.use(flash());

app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(async (username, password, done) => {
  try {
      const user = await User.findOne({ username });
      if (!user) {
        
          return done(null, false, { message: "User not found" });
      }



      const validPass = await argon2.verify(user.password, password);
      
      if (!validPass) {
          return done(null, false, { message: "Wrong password" });
      }

      return done(null, user);
  } catch (err) {
    console.error("Error during authentication:", err);
      return done(err);
  }
}));


// Serialize and deserialize user
passport.serializeUser((user, done) => done(null, user.id));
passport.deserializeUser(async (id, done) => {
  try {
      const user = await User.findById(id);
      done(null, user);
  } catch (err) {
      done(err);
  }
});

app.use((req, res, next) => {
  res.locals.success = req.flash("success");
  res.locals.error = req.flash("error");
  res.locals.currentUser = req.user;
  next();
});


app.get('/favicon.ico', (req, res) => res.status(204).end());

// Routes
app.use("/listings", listingRouter);
app.use("/listings/:id/reviews", reviewRouter);
app.use("/",userRouter);

// Error handling
app.all("*", (req, res, next) => {
  console.error(`404 Error - Page Not Found: ${req.method} ${req.originalUrl}`);
  next(new ExpressError(404, "Page Not Found!"));
});

app.use((err, req, res, next) => {
  const { statusCode = 500, message = "Something Went Wrong!" } = err;
  console.log("Error:", err);
  res.status(statusCode).render("listings/error", { message, statusCode });
});

// server listening
app.listen(8080, () => {
  console.log("listening to server");
});
