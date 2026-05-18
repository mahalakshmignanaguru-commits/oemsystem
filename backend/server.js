const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const examRoutes = require("./routes/examRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/exam", examRoutes);

app.listen(5000, () => {
    console.log("Server running on port 5000");
});