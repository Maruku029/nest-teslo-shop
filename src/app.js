const express = require("express");
const cors = require("cors");
const productRoutes = require("./routes/product.routes");
const authRoutes = require("./routes/auth.routes");
const fileRoutes = require("./routes/file.routes");
const app = express();
const PORT = process.env.PORT || 3000;
app.use(cors());
app.use(express.json());
// Carpeta pública para servir las fotos reales de los productos
app.use("/files/product", express.static("public/products"));
// Rutas de la API REST
app.use("/api/products", productRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/files", fileRoutes);
app.listen(PORT, () => {
  console.log(` Mini Backend corriendo en http://localhost:${PORT}/api`);
});
