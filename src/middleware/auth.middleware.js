const jwt = require("jsonwebtoken");
const SECRET_KEY = "contrasena123"; 

const verifyToken = (req, res, next) => {
    const token = req.headers["authorization"];
    if (!token) return res.status(403).json({ message: "Token requerido" });

    try {
        const decoded = jwt.verify(token.split(" ")[1], SECRET_KEY);
        req.user = decoded; // Guardamos los datos del usuario (id, role) en la petición
        next();
    } catch (error) {
        return res.status(401).json({ message: "Token inválido" });
    }
};

// Middleware para restringir por rol
const authorize = (roles) => {
    return (req, res, next) => {
        if (!roles.includes(req.user.role)) {
            return res.status(403).json({ message: "No tienes permisos para esta acción" });
        }
        next();
    };
};

module.exports = { verifyToken, authorize };