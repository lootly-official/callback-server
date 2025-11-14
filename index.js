import express from "express";
const app = express();
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.send("Server Running Successfully!");
});

// Pubscale Callback Route
app.post("/callback", (req, res) => {
  console.log("Callback received:", req.body);
  res.json({ status: "success", message: "Callback Received" });
});

// Port (Cyclic automatically sets PORT)
app.listen(process.env.PORT || 3000, () => {
  console.log("Server Started...");
});
