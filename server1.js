import mongoose from "mongoose";
import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const app = express();

// Resolve __dirname in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

try {
  await mongoose.connect("mongodb://localhost:27017/alpha_team");
  mongoose.set("debug", true);
} catch {
  console.log("error connecting");
}

const meraSchemaa = new mongoose.Schema({
  name: { type: String, required: true },
  age: { type: Number, min: 18 },
  id: { type: String, unique: true }
});

const criminals = mongoose.model("criminal", meraSchemaa);

app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));

app.post("/inform", async (req, res) => {
  const data = req.body;
  try {
    await criminals.create(data);
    res.redirect("/");
  } catch (err) {
    if (err.code === 11000) {
      res.status(400).send("Error: Unique ID already exists. Please use a different ID.");
    } else {
      res.status(500).send("Internal Server Error");
    }
  }
});

app.get("/getdata", async (req, res) => {
  const data = await criminals.find();
  res.json(data);
});

app.get("/listofApradhi", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "listofApradhi.html"));
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});