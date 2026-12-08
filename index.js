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

    if (mensajeUsuario.includes('hola') || mensajeUsuario.includes('buenas')) {
        respuestaBot = "Hola! Bienvenido a SmartBasket 3B. Cual es tu presupuesto para hoy y tienes alguna restriccion de alimentos?";
    } 
    else if (mensajeUsuario.includes('250')) {
        respuestaBot = "Perfecto. Armaremos una canasta por $250 pesos sin lacteos. Te incluyo: 1 Kilo de Huevo, Frijoles, Arroz, Aceite y Verduras mixtas.\n\nComo prefieres pagar tu pedido? Te envio un 'Link' de pago o prefieres pagar en 'Efectivo' al recoger?";
    } 
    else if (mensajeUsuario.includes('link') || mensajeUsuario.includes('efectivo') || mensajeUsuario.includes('tarjeta')) {
        respuestaBot = "Excelente eleccion! Tu pedido #3B-8492 esta listo.\n\nPresenta este codigo QR en la sucursal para recoger y pagar tu canasta rapido.\n\nRequieres factura por tu compra?";
        imagenUrl = "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=Pedido-SmartBasket-3B-8492";
    }
    else if (mensajeUsuario.includes('si') || mensajeUsuario.includes('factura')) {
        respuestaBot = "Entendido. Te enviaremos un enlace por SMS para que ingreses tu RFC y datos fiscales. Gracias por usar SmartBasket 3B, te esperamos en tienda!";
    }
    else if (mensajeUsuario.includes('no')) {
        respuestaBot = "Perfecto! Tu ticket de compra simple se entregara junto con tu pedido. Gracias por usar SmartBasket 3B, te esperamos pronto!";
    }
    else {
        respuestaBot = "No entendi ese mensaje. Por favor sigue el flujo de la compra (ej. presupuesto, metodo de pago, o si requieres factura).";
    }

    res.json({ respuesta: respuestaBot, imagen: imagenUrl });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor corriendo en puerto ${PORT}`);
});