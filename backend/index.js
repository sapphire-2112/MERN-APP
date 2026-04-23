require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// ================= DB CONNECT =================
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// ================= MODELS =================

// User Schema
const userSchema = new mongoose.Schema({
    name: String,
    email: { type: String, unique: true },
    password: String
});

const User = mongoose.model("User", userSchema);

// Grievance Schema
const grievanceSchema = new mongoose.Schema({
    title: String,
    description: String,
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
}, { timestamps: true });

const Grievance = mongoose.model("Grievance", grievanceSchema);



const auth = (req, res, next) => {
    const token = req.headers.authorization;

    if (!token) return res.status(401).json({ msg: "No token" });

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch {
        res.status(401).json({ msg: "Invalid token" });
    }
};


// Register
app.post("/api/register", async (req, res) => {
    try {
        const { name, email, password } = req.body;

        const existing = await User.findOne({ email });
        if (existing) return res.status(400).json({ msg: "User exists" });

        const hashed = await bcrypt.hash(password, 10);

        const user = await User.create({
            name,
            email,
            password: hashed
        });

        res.json({ msg: "User registered" });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Login
app.post("/api/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });
        if (!user) return res.status(400).json({ msg: "User not found" });

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ msg: "Wrong password" });

        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        res.json({ token });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// ================= GRIEVANCE ROUTES =================

// Create grievance
app.post("/api/grievances", auth, async (req, res) => {
    try {
        const { title, description } = req.body;

        const grievance = await Grievance.create({
            title,
            description,
            userId: req.user.id
        });

        res.json(grievance);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Get all
app.get("/api/grievances", auth, async (req, res) => {
    const data = await Grievance.find();
    res.json(data);
});

// Get by ID
app.get("/api/grievances/:id", auth, async (req, res) => {
    const data = await Grievance.findById(req.params.id);
    res.json(data);
});

// Update
app.put("/api/grievances/:id", auth, async (req, res) => {
    const updated = await Grievance.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );
    res.json(updated);
});

// Delete
app.delete("/api/grievances/:id", auth, async (req, res) => {
    await Grievance.findByIdAndDelete(req.params.id);
    res.json({ msg: "Deleted" });
});

app.get("/api/grievances/search", auth, async (req, res) => {
    const { title } = req.query;

    const results = await Grievance.find({
        title: { $regex: title, $options: "i" }
    });

    res.json(results);
});



app.get("/", (req, res) => {
    res.send("API Running...");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});