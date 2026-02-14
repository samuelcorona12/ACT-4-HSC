const express = require("express");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const User = require("../models/user");

const router = express.Router();
const SECRET_KEY = "contrasena123";

// REGISTRO
router.post("/register", async (req, res) => {
    const { username, password, role } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    
    try {
        const newUser = await User.create({ username, password: hashedPassword, role });
        res.status(201).json({ message: "Usuario creado", userId: newUser._id });
    } catch (error) {
        res.status(400).json({ message: "Error al crear usuario" });
    }
});

// LOGIN (Para obtener el Token)
router.post("/login", async (req, res) => {
    const { username, password } = req.body;
    const user = await User.findOne({ username });

    if (user && await bcrypt.compare(password, user.password)) {
        const token = jwt.sign(
            { id: user._id, role: user.role }, 
            SECRET_KEY, 
            { expiresIn: "2h" }
        );
        res.json({ token });
    } else {
        res.status(401).json({ message: "Credenciales inválidas" });
    }
});

module.exports = router;