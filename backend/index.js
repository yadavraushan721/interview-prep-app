// ! create an express server and check if it's working

import express from "express";
import cors from "cors"; // cross origin resource sharing (browser blocks the request)

// 1) we are importing express module which we installed using npm i

// 2) call / invoke the function

import userRoutes from "./routes/auth-route.js";
import sessionRoutes from "./routes/session-route.js"; // ✅ ADD THIS

import connectDB from "./config/database-config.js"; //✅ Now connect DB in index.js

import dotenv from "dotenv";
dotenv.config();

connectDB(); // 👈 ADD THIS

let app = express(); // object = {listen}

// ✅ FIXED CORS (correct spelling + proper config)
// ✅ CORS
app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  }),
);

// ✅ Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/auth", userRoutes); // https:localhost:9001/api/auth/signup
app.use("/api/sessions", sessionRoutes); // ✅ THIS FIXES YOUR ERROR

// https://nodejs.org/en/ (/) => this base url
// https://nodejs.org/en/blog => /blog is one endpoint

// 4)  declare routes -> app.http_method('endpoint', callback)

app.get("/", (req, res) => {
  // req, res -> object
  //   res.send("Welcome");
  //   console.log("executing");
  //   res.json({
  //     success: true,
  //     message: "okay",
  //     data: { userName: "abc" },
  //   });

  console.log("home page");

  res.status(200).json({
    success: true,
    message: "Backend Working🚀",
  });
});

app.get("/about", (req, res) => {
  console.log("about page  ");
  res.status(122).json({
    message: "h1",
  });
});

//3) assign a port number to our server
app.listen(9001, () => {
  console.log("Server Started .....  http://localhost:9001");
});

// app.listen(PORT-NUMBER, callback)

//! to check if the server is running, in cmd(git bash),goto backend folder and type "npx nodemon index.js"

// open browser -> localhost: PORT_NUMBER and press enter
