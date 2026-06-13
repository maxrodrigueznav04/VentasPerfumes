// 0. PARCHE DE RED PARA NODE.JS V24+
const dns = require('dns');
dns.setDefaultResultOrder('ipv4first'); // Obliga a Node a usar IPv4 para evitar ECONNREFUSED

// Carga de variables de entorno y módulos principales
require('dotenv').config();
const express = require('express'); // Declarado una sola vez
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// ==========================================
// 1. MIDDLEWARES (Configuraciones base)
// ==========================================
app.use(cors());
app.use(express.json()); 
//app.use(express.static('public')); 

// ==========================================
// 2. IMPORTACIÓN Y USO DE RUTAS
// ==========================================
const productoRoutes = require('./src/routes/productoRoutes');
const clienteRoutes = require('./src/routes/clienteRoutes');
const ventaRoutes = require('./src/routes/ventaRoutes');

app.use('/api/productos', productoRoutes);
app.use('/api/clientes', clienteRoutes);
app.use('/api/ventas', ventaRoutes);

// ==========================================
// 3. CONEXIÓN A BASE DE DATOS (Atlas)
// ==========================================
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('🚀 ¡Conexión exitosa a MongoDB Atlas!'))
    .catch(err => console.error('❌ Error al conectar a la base de datos:', err.message));

// ==========================================
// 4. INICIAR EL SERVIDOR / EXPORTAR PARA VERCEL
// ==========================================
if (process.env.NODE_ENV !== 'production') {
    app.listen(PORT, () => {
        console.log(`⭐ Servidor escuchando localmente en el puerto ${PORT}`);
    });
}

// Vercel necesita que exportemos la app
module.exports = app;