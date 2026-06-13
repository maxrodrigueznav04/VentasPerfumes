const express = require('express');
const router = express.Router();
const Producto = require('../models/producto'); // Mandamos llamar a tu molde

// Ruta POST para registrar un nuevo perfume
router.post('/', async (req, res) => {
    try {
        const nuevoPerfume = new Producto(req.body);
        await nuevoPerfume.save();
        res.status(201).json({ 
            mensaje: 'Perfume registrado con éxito', 
            perfume: nuevoPerfume 
        });
    } catch (error) {
        res.status(400).json({ 
            error: 'Hubo un problema al registrar el perfume', 
            detalle: error.message 
        });
    }
});

// Ruta GET para obtener todos los perfumes (Consultar inventario)
router.get('/', async (req, res) => {
    try {
        const productos = await Producto.find(); // Busca todos los documentos en la colección
        res.status(200).json(productos);
    } catch (error) {
        res.status(500).json({ 
            error: 'Hubo un error al consultar el inventario',
            detalle: error.message
        });
    }
});

module.exports = router;