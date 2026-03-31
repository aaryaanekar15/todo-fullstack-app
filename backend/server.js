const User = require("./models/User");
const Task = require("./models/Task");
const mongoose = require("mongoose");
const express = require("express");
const cors = require("cors");
const bcrypt = require("bcrypt");

mongoose.connect("mongodb://127.0.0.1:27017/todo-app")
    .then(() => console.log("MongoDB Connected"))
    .catch((err) => console.log(err));

const app = express();

app.use(cors());
app.use(express.json());
const PORT = 5000;

app.get("/", (req, res) => {
    res.send("Server is running");
});



app.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.json({ message: "Invalid credentials" });
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.json({ message: "Invalid credentials" });
        }

        res.json({
            message: "Login successful",
            userId: user._id
        });

    } catch (error) {
        res.json({ error: error.message });
    }
});


app.post("/add-task", async (req, res) => {
    try {
        const { userId, task } = req.body;

        const newTask = new Task({
            userId,
            task,
            completed: false
        });

        await newTask.save();

        res.json({ message: "Task added" });

    } catch (error) {
        res.json({ error: error.message });
    }
});


app.get("/tasks/:userId", async (req, res) => {
    try {
        const tasks = await Task.find({ userId: req.params.userId });
        res.json(tasks);
    } catch (error) {
        res.json({ error: error.message });
    }
});


app.delete("/delete-task/:id", async (req, res) => {
    try {
        await Task.findByIdAndDelete(req.params.id);
        res.json({ message: "Task deleted" });
    } catch (error) {
        res.json({ error: error.message });
    }
});


app.put("/toggle-task/:id", async (req, res) => {
    try {
        const task = await Task.findById(req.params.id);
        task.completed = !task.completed;
        await task.save();

        res.json({ message: "Task updated" });
    } catch (error) {
        res.json({ error: error.message });
    }
});


app.post("/register", async (req, res) => {
    try {
        const { name, email, password } = req.body;

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.json({ message: "User already exists" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new User({
            name,
            email,
            password: hashedPassword
        });

        await newUser.save();

        res.json({ message: "User registered successfully" });

    } catch (error) {
        res.json({ error: error.message });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

