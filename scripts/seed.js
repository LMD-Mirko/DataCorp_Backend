// scripts/seed.js
// Script simple para insertar datos de ejemplo en la colección clientes.
// Uso: node scripts/seed.js (asegúrate de tener MONGO_URI en .env)

require('dotenv').config();
const mongoose = require('mongoose');
const Cliente = require('../models/Cliente');
const Pelicula = require('../models/Pelicula');

const MONGO_URI = process.env.MONGO_URI;
if (!MONGO_URI) {
  console.error('Define MONGO_URI en .env antes de ejecutar este script');
  process.exit(1);
}

async function seed() {
  await mongoose.connect(MONGO_URI);
  console.log('Conectado para seed');

  // Datos de ejemplo
  const sample = [
    { nombre: 'Ana Pérez', edad: 34, compras: 12 },
    { nombre: 'Luis Gómez', edad: 28, compras: 3 },
    { nombre: 'María López', edad: 45, compras: 7 },
    { nombre: 'Carlos Ruiz', edad: 52, compras: 0 },
    { nombre: 'Sofía Díaz', edad: 19, compras: 1 },
    { nombre: 'Jorge Fernández', edad: 41, compras: 15 },
    { nombre: 'Lucía Martínez', edad: 30, compras: 6 },
    { nombre: 'Pablo Castillo', edad: 67, compras: 2 },
    { nombre: 'Marta Ortega', edad: 55, compras: 9 },
    { nombre: 'Diego Silva', edad: 23, compras: 4 }
  ];

  const peliculasSample = [
    { titulo: 'El Despertar', año: 2018, genero: 'Drama', rating: 7.3, vistas: 120 },
    { titulo: 'Noche en la Ciudad', año: 2020, genero: 'Acción', rating: 6.8, vistas: 340 },
    { titulo: 'Viaje a Marte', año: 2022, genero: 'Ciencia ficción', rating: 8.1, vistas: 890 },
    { titulo: 'Amor y Otras Cosas', año: 2017, genero: 'Romance', rating: 6.2, vistas: 75 },
    { titulo: 'El Gran Robo', año: 2019, genero: 'Crimen', rating: 7.9, vistas: 540 }
  ];

  await Cliente.deleteMany({});
  const inserted = await Cliente.insertMany(sample);
  console.log(`Insertados ${inserted.length} clientes de ejemplo`);
  await Pelicula.deleteMany({});
  const insP = await Pelicula.insertMany(peliculasSample);
  console.log(`Insertadas ${insP.length} películas de ejemplo`);
  await mongoose.disconnect();
}

seed().catch(err => {
  console.error(err);
  process.exit(1);
});
