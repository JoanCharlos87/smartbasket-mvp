const express = require('express');
const path = require('path');
require('dotenv').config();

const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.post('/api/chat', (req, res) => {
    const mensajeUsuario = String(req.body.mensaje || "").toLowerCase();
    console.log("Texto analizado:", mensajeUsuario);

    let respuestaBot = "";
    let imagenUrl = "";

    // 1. Detecta el método de pago y genera el QR
    if (mensajeUsuario.includes('link') || mensajeUsuario.includes('efectivo') || mensajeUsuario.includes('tarjeta')) {
        respuestaBot = "Excelente eleccion! Tu pedido #3B-8492 esta listo.\n\nPresenta este codigo QR en la sucursal para recoger y pagar tu canasta rapido.\n\nRequieres factura por tu compra?";
        imagenUrl = "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=Pedido-SmartBasket-3B-8492";
    }
    // 2. Detecta la solicitud de factura (busca la palabra exacta "si")
    else if (mensajeUsuario.match(/\bsi\b/) || mensajeUsuario.includes('factura')) {
        respuestaBot = "Entendido. Te enviaremos un enlace por SMS para que ingreses tu RFC y datos fiscales. Gracias por usar SmartBasket 3B, te esperamos en tienda!";
    }
    // 3. Detecta la negativa de factura (busca la palabra exacta "no")
    else if (mensajeUsuario.match(/\bno\b/)) {
        respuestaBot = "Perfecto! Tu ticket de compra simple se entregara junto con tu pedido. Gracias por usar SmartBasket 3B, te esperamos pronto!";
    }
    // 4. Detecta CUALQUIER presupuesto numérico (ej. 430, 1000, 650)
    else if (mensajeUsuario.match(/\d+/)) {
        const cantidad = mensajeUsuario.match(/\d+/)[0]; // Extrae el número del texto
        respuestaBot = "Perfecto. Armaremos una canasta por $" + cantidad + " pesos contemplando tus restricciones. Te incluyo: 1 Kilo de Huevo, Frijoles, Arroz, Aceite y Verduras mixtas.\n\nComo prefieres pagar tu pedido? Te envio un 'Link' de pago o prefieres pagar en 'Efectivo' al recoger?";
    } 
    // 5. Detecta saludos básicos para iniciar la conversación
    else if (mensajeUsuario.includes('hola') || mensajeUsuario.includes('buenas')) {
        respuestaBot = "Hola! Bienvenido a SmartBasket 3B. Cual es tu presupuesto para hoy y tienes alguna restriccion de alimentos?";
    } 
    // 6. Mensaje de error si la maestra escribe algo totalmente fuera del flujo
    else {
        respuestaBot = "No entendi ese mensaje. Por favor sigue el flujo de la compra (ej. presupuesto, metodo de pago, o si requieres factura).";
    }

    res.json({ respuesta: respuestaBot, imagen: imagenUrl });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor corriendo en puerto ${PORT}`);
});