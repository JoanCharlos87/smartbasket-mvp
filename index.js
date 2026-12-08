const express = require('express');
const axios = require('axios');
require('dotenv').config();

const app = express();
app.use(express.json());

app.use((req, res, next) => {
    console.log(`[RADAR] Petición entrante: ${req.method} ${req.url}`);
    next();
});

const VERIFY_TOKEN = process.env.WEBHOOK_VERIFY_TOKEN;
const WHATSAPP_TOKEN = process.env.GRAPH_API_TOKEN;
const PORT = process.env.PORT || 3000;

app.get('/webhook', (req, res) => {
    let mode = req.query['hub.mode'];
    let token = req.query['hub.verify_token'];
    let challenge = req.query['hub.challenge'];

    if (mode && token) {
        if (mode === 'subscribe' && token === VERIFY_TOKEN) {
            res.status(200).send(challenge);
        } else {
            res.sendStatus(403);
        }
    } else {
        res.sendStatus(400);
    }
});

app.post('/webhook', (req, res) => {
    let body = req.body;

    console.log("=== MENSAJE RECIBIDO DESDE META ===");
    console.log(JSON.stringify(body, null, 2));

    if (body.object) {
        if (body.entry && body.entry[0].changes && body.entry[0].changes[0].value.messages && body.entry[0].changes[0].value.messages[0]) {
            let phone_number_id = body.entry[0].changes[0].value.metadata.phone_number_id;
            let from = body.entry[0].changes[0].value.messages[0].from;
            let msg_body = body.entry[0].changes[0].value.messages[0].text.body;

            let response_text = "Hola! Bienvenido a SmartBasket 3B. Cual es tu presupuesto para hoy y tienes alguna restriccion de alimentos?";

            if (msg_body.toLowerCase().includes("250")) {
                response_text = "Entendido! 250 pesos y sin lacteos. Dejame buscar en el catalogo de tu Tienda 3B mas cercana... (Armando canasta de prueba: Frijol, Arroz, Aceite)";
            }

            axios({
                method: 'POST',
                url: 'https://graph.facebook.com/v17.0/' + phone_number_id + '/messages',
                data: {
                    messaging_product: 'whatsapp',
                    to: from,
                    text: { body: response_text }
                },
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': 'Bearer ' + WHATSAPP_TOKEN
                }
            }).catch(error => {
                console.log(error);
            });
        }
        res.sendStatus(200);
    } else {
        res.sendStatus(404);
    }
});

app.listen(PORT, () => {
    console.log("Servidor corriendo en puerto " + PORT);
});