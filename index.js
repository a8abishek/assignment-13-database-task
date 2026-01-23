import express from "express";
import dotenv from "dotenv";
// import
import postrouter from "./src/router/postRoutes.js";

//import
import DBConnection from "./src/config/dbconfig.js";

//setup app
const app = express();

// App Middleware
app.use(express.json());

// env load
dotenv.config({ path: "./.env" });

//connection with Db
DBConnection();

// Use routes
app.use("/user/api", postrouter);


// test route
app.get("/", (req, res) => {
  res.send("API is running");
});

//server listen
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`server Running.. on http://localhost:${PORT}`);
});
