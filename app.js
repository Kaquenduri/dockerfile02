const express = require("express");
const app = express();
const path = require("path");

// Middleware para servir archivos estáticos
app.use(express.static("public"));

// Importar rutas
const clientesRoutes = require("./routes/clientes");
const productosRoutes = require("./routes/productos");

app.use("/clientes", clientesRoutes);
app.use("/productos", productosRoutes);

// Ruta principal
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Para Docker
app.listen(9000, "0.0.0.0", () => {
  console.log("Servidor corriendo en http://localhost:9000");
});
