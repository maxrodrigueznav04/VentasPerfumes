const express = require('express');
const router = express.Router();
const Venta = require('../models/venta');
const Producto = require('../models/producto'); 

// POST: Registrar venta y restar inventario
router.post('/', async (req, res) => {
    try {
        const { cliente_id, productos } = req.body;
        let total = 0;

        // 1. Verificación de stock 
        for (let item of productos) {
            const productoDB = await Producto.findById(item.producto_id);
            if (!productoDB) return res.status(404).json({ error: 'Producto no encontrado' });
            
            if (productoDB.stock < item.cantidad) {
                return res.status(400).json({ error: `Stock insuficiente para ${productoDB.nombre}` });
            }
            total += productoDB.precio * item.cantidad;
        }

        // 2. Crear la venta
        const nuevaVenta = new Venta({ cliente_id, productos, total_venta: total });
        await nuevaVenta.save();

        // 3. Restar el stock
        for (let item of productos) {
            await Producto.findByIdAndUpdate(item.producto_id, {
                $inc: { stock: -item.cantidad } 
            });
        }

        res.status(201).json({ mensaje: 'Venta exitosa', venta: nuevaVenta });
    } catch (error) {
        res.status(500).json({ error: 'Error procesando la venta', detalle: error.message });
    }
});

// GET: Reportes para el Dashboard
router.get('/reportes', async (req, res) => {
    try {
        const ventas = await Venta.find();
        const totalVendido = ventas.reduce((suma, v) => suma + v.total_venta, 0);
        const ventasPremium = ventas.filter(v => v.total_venta > 10000).length;

        res.status(200).json({ totalVendido, ventasPremium });
    } catch (error) {
        res.status(500).json({ error: 'Error en reportes' });
    }
});

module.exports = router;