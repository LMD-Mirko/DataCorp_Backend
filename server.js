// server.js - Punto de entrada principal
// Uso: node server.js (asegúrate de tener .env con MONGO_URI y PORT)

// Cargar variables de entorno temprano
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const clientesRouter = require('./routes/clientes');
const peliculasRouter = require('./routes/peliculas');
const restaurantsRouter = require('./routes/restaurants');
const estudiantesRouter = require('./routes/estudiantes');
const bancosRouter = require('./routes/bancos');
const path = require('path');

const app = express();

// Middlewares
app.use(cors()); // Permite llamadas desde frontend o Power BI
app.use(express.json()); // Parsear JSON en body

// Rutas
app.use('/api/clientes', clientesRouter);
app.use('/api/peliculas', peliculasRouter);
app.use('/api/restaurants', restaurantsRouter);
app.use('/api/estudiantes', estudiantesRouter);
app.use('/api/bancos', bancosRouter);

// Servir archivos estáticos para un dashboard simple (public/)
app.use(express.static(path.join(__dirname, 'public')));

// Health check básico
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Manejo de errores global (middleware)
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Error interno del servidor'
  });
});

// Leer configuración desde .env con valores por defecto
const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI;

if (!MONGO_URI) {
  console.error('ERROR: La variable de entorno MONGO_URI no está definida.');
  process.exit(1);
}

// Conexión a MongoDB Atlas
mongoose.connect(MONGO_URI, {
  // Opciones modernas de Mongoose (si se necesita ajustar, modificar aquí)
})
  .then(() => {
    console.log('Conectado a MongoDB Atlas');

    // Iniciar servidor después de conectar a la BD
    app.listen(PORT, () => {
      console.log(`Servidor escuchando en http://localhost:${PORT}`);
    });
  })
  .catch(err => {
    console.error('Error conectando a MongoDB:', err.message);
    process.exit(1);
  });

module.exports = app; // Export para pruebas o importación
