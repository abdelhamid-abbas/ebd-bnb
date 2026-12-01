// ebd bn'b: Lab 5 part 1's one-file server.js, for comparison only. Not part of the split project.
// Lab 4's server.js, same sections. DATABASE, MODEL and the controllers changed.

import "dotenv/config";
import express from "express";
import { connectDB } from "./db.js";

import listingRoutes from "./routes/listingRoutes.js";

const app = express();

// ========== MIDDLEWARE ==========
// Log every request, then pass it on
app.use((req, res, next) => {
  console.log(req.method, req.url);
  next();
});

// Read JSON request bodies into req.body
app.use(express.json());




// ========== ROUTES ==========
app.get("/", (req, res) => {
  res.send("Welcome to ebd bn'b");
});
// ========== ROUTES ==========
app.get("/", (req, res) => {
  res.send("Welcome to ebd bn'b");
});

app.use("/api/listings", listingRoutes);

// ========== START ==========
await connectDB(); // no database, no server
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});