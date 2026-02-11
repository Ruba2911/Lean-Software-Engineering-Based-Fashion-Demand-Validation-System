const express = require("express");
const { MongoClient } = require("mongodb");
const cors = require("cors");
require("dotenv").config();

const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB connection
const uri = process.env.MONGODB_URI || "mongodb://localhost:27017";
const client = new MongoClient(uri);

let db;

async function connectToMongoDB() {
  try {
    await client.connect();
    db = client.db("leanfashion");
    console.log("Connected to MongoDB");
  } catch (error) {
    console.error("MongoDB connection error:", error);
  }
}

// Routes
app.get("/api/designs", async (req, res) => {
  try {
    const designs = await db.collection("designs").find().toArray();
    res.json(designs);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post("/api/designs", async (req, res) => {
  try {
    const result = await db.collection("designs").insertOne(req.body);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put("/api/designs/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const result = await db
      .collection("designs")
      .updateOne({ id }, { $set: req.body });
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get("/api/preorders", async (req, res) => {
  try {
    const preorders = await db.collection("preorders").find().toArray();
    res.json(preorders);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post("/api/preorders", async (req, res) => {
  try {
    const result = await db.collection("preorders").insertOne(req.body);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get("/api/users", async (req, res) => {
  try {
    const users = await db.collection("users").find().toArray();
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post("/api/users", async (req, res) => {
  try {
    const result = await db.collection("users").insertOne(req.body);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get("/api/feedback", async (req, res) => {
  try {
    const feedback = await db.collection("feedback").find().toArray();
    res.json(feedback);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post("/api/feedback", async (req, res) => {
  try {
    const result = await db.collection("feedback").insertOne(req.body);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Start server
connectToMongoDB().then(() => {
  app.listen(port, () => {
    console.log(`Server running on port ${port}`);
  });
});
