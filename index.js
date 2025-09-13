import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";


const servidor = express();

servidor.use(cors());

servidor.use(express.json());

servidor.get("/colores", (peticion, respuesta) => {
    respuesta.json([]);
});

servidor.post("/colores/nuevo", (peticion, respuesta, siguiente) => {
    let { r, g, b } = peticion.body;
    let valido = true;
    [r, g, b].forEach(valor => 
        valido = valido && valor != undefined && /^[0-9]{1,3}$/.test(valor) && Number(valor) <= 255);
    if(!valido){
        return siguiente(true);
    }
    respuesta.status(201);
    respuesta.json( {_id : "jsjsjsjsj"});
});

servidor.delete("/colores/borrar/:id", (peticion, respuesta, siguiente) => {
    let {id} = peticion.params;
    if(!/^[0-9a-f]{24}$/.test(id)){
        return siguiente();
    }
    respuesta.sendStatus(204);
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
