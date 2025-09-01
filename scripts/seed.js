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
  // Datos de ejemplo para restaurants
  const restaurantsSample = [
    { nombre: 'La Esquina', direccion: 'Av. Principal 123', ciudad: 'Ciudad A', telefono: '555-1234', tipo_cocina: 'Mediterránea', rating: 4.5, abierto: true },
    { nombre: 'Sabor Local', direccion: 'Calle 45 #67', ciudad: 'Ciudad B', telefono: '555-5678', tipo_cocina: 'Comida típica', rating: 4.0, abierto: false },
    { nombre: 'Pasta y Punto', direccion: 'Boulevard 9', ciudad: 'Ciudad A', telefono: '555-9012', tipo_cocina: 'Italiana', rating: 4.7, abierto: true }
  ];

  const Restaurant = require('../models/Restaurant');
  await Restaurant.deleteMany({});
  const insR = await Restaurant.insertMany(restaurantsSample);
  console.log(`Insertados ${insR.length} restaurants de ejemplo`);

  // Datos de ejemplo para estudiantes
  const estudiantesSample = [
    { nombre: 'Andrés Torres', edad: 20, grado: '3A', matricula: 'E2025001', promedio: 4.2 },
    { nombre: 'Valeria Ruiz', edad: 22, grado: '4B', matricula: 'E2025002', promedio: 3.8 },
    { nombre: 'Diego Morales', edad: 19, grado: '2C', matricula: 'E2025003', promedio: 4.5 }
  ];

  const Estudiante = require('../models/Estudiante');
  await Estudiante.deleteMany({});
  const insE = await Estudiante.insertMany(estudiantesSample);
  console.log(`Insertados ${insE.length} estudiantes de ejemplo`);

  // Datos de ejemplo para bancos
  const bancosSample = [
    { nombre: 'Banco Central', sucursales: 10, ciudad_principal: 'Ciudad A', telefono: '600-1000', activo: true },
    { nombre: 'Caja Popular', sucursales: 3, ciudad_principal: 'Ciudad B', telefono: '600-2000', activo: true }
  ];

  const Banco = require('../models/Banco');
  await Banco.deleteMany({});
  const insB = await Banco.insertMany(bancosSample);
  console.log(`Insertados ${insB.length} bancos de ejemplo`);

  await mongoose.disconnect();
}

seed().catch(err => {
  console.error(err);
  process.exit(1);
});
