const mongoose = require('mongoose');

const clienteSchema = new mongoose.Schema({
    nombre: {
        type: String,
        required: true,
        trim: true
    },
    primer_apellido: {
        type: String,
        required: true,
        trim: true
    },
    segundo_apellido: {
        type: String,
        trim: true
    },
    email: {
        type: String,
        required: true,
        unique: true, // Evita correos duplicados
        trim: true,
        lowercase: true
    },
    fechaRegistro: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Cliente', clienteSchema);