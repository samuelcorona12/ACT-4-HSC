const express = require("express");
const Product = require("../models/product");
const { verifyToken, authorize } = require("../middleware/auth.middleware");

const router = express.Router();

// CUALQUIER USUARIO LOGUEADO: Ver productos
router.get("/", verifyToken, async (req, res) => {
    const products = await Product.find();
    res.json(products);
});

router.get("/:id", verifyToken, async (req, res) => {
    const product = await Product.findById(req.params.id);
    res.json(product);
});

// SOLO ADMIN: Crear y Eliminar
router.post("/", verifyToken, authorize(["admin"]), async (req, res) => {
    const product = await Product.create(req.body);
    res.status(201).json(product);
});

router.delete("/:id", verifyToken, authorize(["admin"]), async (req, res) => {
    await Product.findByIdAndDelete(req.params.id);
    res.status(204).send();
});

// ACTUALIZACIÓN (Lógica mixta)
router.put("/:id", verifyToken, async (req, res) => {
    const { role } = req.user;
    let updateData = req.body;

    // Si es user, solo permitimos actualizar el stock
    if (role === "user") {
        updateData = { stock: req.body.stock }; 
        // Si intentó mandar precio o nombre, Mongoose lo ignorará si solo pasamos stock
    }

    const product = await Product.findByIdAndUpdate(req.params.id, updateData, { new: true });
    res.json(product);
});

module.exports = router;