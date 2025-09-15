import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import { leerColor, crearColor, borrarColor } from "./mongodb.js";

const servidor = express();

servidor.use(cors());

servidor.use(express.json());

servidor.get("/colores", async (peticion, respuesta) => {
    try {
        let colores = await leerColor();
        respuesta.json(colores);
    } catch (error) {
        respuesta.status(500);
        respuesta.json({ error: "error en el servidor" })
    }
});

servidor.post("/colores/nuevo", async (peticion, respuesta, siguiente) => {
    let { r, g, b } = peticion.body;
    let valido = true;
    [r, g, b].forEach(valor =>
        valido = valido && valor != undefined && /^[0-9]{1,3}$/.test(valor) && Number(valor) <= 255);
    if (!valido) {
        return siguiente(true);
    }
    try {
        let _id = await crearColor({ r, g, b });
        respuesta.status(201);
        respuesta.json({ _id });
    } catch (error) {
        respuesta.status(500);
        respuesta.json({ error: "error en el servidor" })
    }

});

servidor.delete("/colores/borrar/:id", async (peticion, respuesta, siguiente) => {
    let { id } = peticion.params;
    if (!/^[0-9a-f]{24}$/.test(id)) {
        return siguiente();
    }
    try {
        let cantidad = await borrarColor(id);
        if (!cantidad) {
            return siguiente();
        }
        respuesta.sendStatus(204);
    } catch (error) {
        respuesta.status(500);
        respuesta.json({ error: "error en el servidor" })
    }

});


servidor.use((error, peticion, respuesta, siguiente) => {
    respuesta.status(400);
    respuesta.json({ error: "error en la petición" });
});

servidor.use((peticion, respuesta) => {
    respuesta.status(404);
    respuesta.json({ error: "recurso no encontrado" });
});

servidor.listen(process.env.PORT);
