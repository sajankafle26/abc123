const express = require('express');
const router = express.Router();
const app = express();
app.use(express.json());
const jwt = require("jsonwebtoken");
const SECRET_KEY = "mysecretkey";

router.post('/login', (req, res) => {
    const { username, password } = req.body;
    if (username === "admin" && password === "pass") {
        const token = jwt.sign({ username: username }, SECRET_KEY, { expiresIn: "1h" });
        return res.json({ message: "Login successful", token: token });
    }
    res.status(401).json({ message: "Invalid credentials" });
});
module.exports = router;