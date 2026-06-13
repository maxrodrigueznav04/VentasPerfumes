const express = require('express');
const router = express.Router();
const Cliente = require('../models/cliente'); // Importamos el molde de clientes

// Ruta POST: Registrar un nuevo cliente
router.post('/', async (req, res) => {
    try {
        const nuevoCliente = new Cliente(req.body);
        await nuevoCliente.save();
        res.status(201).json({ 
            mensaje: 'Cliente registrado con éxito', 
            cliente: nuevoCliente 
        });
    } catch (error) {
        res.status(400).json({ 
            error: 'Hubo un problema al registrar al cliente', 
            detalle: error.message 
        });
    }
});

// Ruta GET: Obtener la lista de todos los clientes
router.get('/', async (req, res) => {
    try {
        const clientes = await Cliente.find();
        res.status(200).json(clientes);
    } catch (error) {
        res.status(500).json({ 
            error: 'Hubo un error al consultar los clientes', 
            detalle: error.message 
        });
    }
});

module.exports = router;