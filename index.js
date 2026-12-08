const express = require('express');
const path = require('path');
require('dotenv').config();

const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.post('/api/chat', (req, res) => {
    // Aseguramos que se convierta en texto (String) para evitar errores de lectura
    const mensajeUsuario = String(req.body.mensaje || "").toLowerCase();
    
    // Esto imprimirá en Render exactamente lo que el bot está analizando
    console.log("Texto analizado por el bot:", mensajeUsuario);

    let respuestaBot = "";

    // Evaluamos primero el presupuesto
    if (mensajeUsuario.includes('250')) {
        respuestaBot = "Perfecto. Armaremos una canasta por 250 pesos sin lacteos. Te incluyo: 1 Kilo de Huevo, Frijoles, Arroz, Aceite y Verduras mixtas.";
    } 
    // Si no hay presupuesto, evaluamos si es un saludo
    else if (mensajeUsuario.includes('hola') || mensajeUsuario.includes('buenas')) {
        respuestaBot = "Hola! Bienvenido a SmartBasket 3B. Cual es tu presupuesto para hoy y tienes alguna restriccion de alimentos?";
    } 
    // Si no coincide con nada
    else {
        respuestaBot = "No entendi ese mensaje. Me puedes decir tu presupuesto?";
    }

    res.json({ respuesta: respuestaBot });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Servidor corriendo en puerto ${PORT}`);
});