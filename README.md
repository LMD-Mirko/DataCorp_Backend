# DataCorp Backend (Express + Mongoose)

Proyecto minimal backend en Node.js usando Express y Mongoose, listo para conectarse a MongoDB Atlas.

Características principales:
- Conexión a MongoDB Atlas mediante la variable de entorno `MONGO_URI`.
- Uso de `dotenv` y `cors`.
- Estructura basada en carpetas: `/models`, `/controllers`, `/routes`.
- Endpoints:
  - GET `/api/clientes` → devuelve todos los clientes.
  - GET `/api/clientes/:id` → devuelve un cliente por id.
    - GET `/api/peliculas` → devuelve todas las películas.
    - GET `/api/peliculas/:id` → devuelve una película por id.

Requisitos
- Node.js 14+ (recomendado 16+)
- MongoDB Atlas (cadena de conexión)

Instalación y ejecución

1. Clonar el repositorio (si aplica) y abrir la carpeta del proyecto.

2. Crear `.env` basado en `.env.example` y completar `MONGO_URI` y `PORT`.

3. Instalar dependencias:

```powershell
npm install
```

4. Ejecutar en desarrollo (requiere `nodemon`) o en producción:

```powershell
npm run dev
# o
npm start
```

Dashboard local (gráficos en español)

1. El servidor sirve una UI simple en `public/`.
2. Si quieres datos de ejemplo, ejecuta el seed script:

```powershell
node scripts/seed.js
```

3. Abre en el navegador: http://localhost:4000/ y verás gráficos en español (barras, histograma y pastel).

Endpoints de películas

- Obtener todas las películas: GET /api/peliculas
- Obtener película por id: GET /api/peliculas/:id

Pruebas rápidas

Después de iniciar el servidor, comprobar:

- Health: GET http://localhost:PORT/health
- Todos los clientes: GET http://localhost:PORT/api/clientes
- Cliente por id: GET http://localhost:PORT/api/clientes/<id>

Consumir desde Power BI

Power BI puede llamar a la API REST que devuelve JSON.

1. En Power BI Desktop, elegir "Obtener datos" → "Web".
2. Pegar la URL del endpoint (por ejemplo `https://tu-servidor/api/clientes`).
3. Si tu API requiere autenticación, configura los encabezados adecuados (Authorization, API key, etc.).

Notas de seguridad y buenas prácticas

- Nunca subas `.env` a repositorios públicos.
- Para producción, usar variables de entorno en el host (Azure, AWS, Docker, etc.).
- Añadir paginación, filtros y validación para endpoints que devuelven grandes volúmenes de datos.

Arquitectura de archivos

```
server.js
models/Cliente.js
controllers/clientesController.js
routes/clientes.js
.env.example
.gitignore
package.json
README.md
```

Contacto

Este proyecto fue creado para cubrir los requisitos de una API REST básica consumible desde frontend o Power BI.
