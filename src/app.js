const express = require("express");
const productsRoutes = require("./routes/products.routes");
const authRoutes = require("./routes/auth.routes");

const app = express();

// Middleware para leer JSON
app.use(express.json());

// Rutas
app.use("/products", productsRoutes);

app.use("/auth", authRoutes);

app.use("/products", productsRoutes);

module.exports = app;