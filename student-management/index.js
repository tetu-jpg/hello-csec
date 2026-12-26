const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());

const studentRoutes = require("./routes/studentRoutes");

app.use("/api/students", studentRoutes);

app.get("/", (req, res) => {
    res.json({
        message: "Welcome to Student Management API"
    });
});

app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found"
    });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});