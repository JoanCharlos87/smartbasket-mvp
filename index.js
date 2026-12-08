const express = require('express');
const path = require('path');
require('dotenv').config();

const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.post('/api/chat', (req, res) => {
    const mensajeUsuario = req.body.mensaje.toLowerCase();
    let respuestaBot = "";

    if (mensajeUsuario.includes('hola')) {
        respuestaBot = "Hola! Bienvenido a SmartBasket 3B. Cual es tu presupuesto para hoy y tienes alguna restriccion de alimentos?";
    } else if (mensajeUsuario.includes('250')) {
        respuestaBot = "Perfecto. Armaremos una canasta por 250 pesos sin lacteos. Te incluyo: 1 Kilo de Huevo, Frijoles, Arroz, Aceite y Verduras mixtas.";
    } else {
        respuestaBot = "No entendi ese mensaje. Me puedes decir tu presupuesto?";
    }

    res.json({ respuesta: respuestaBot });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Servidor corriendo en puerto ${PORT}`);
});