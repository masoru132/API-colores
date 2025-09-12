import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";

const servidor = express();

servidor.use(cors());

servidor.use(express.json());

servidor.get("/colores", async (peticion,respuesta) => {
    try{

    } catch{

    }
});

servidor.post("/colores/nuevo", (peticion,respuesta,siguiente) =>{

});

servidor.delete("/colores/borrar/:id", (peeticion,respuesta,siguiente) =>{});





servidor.use((error, peticion, respuesta, siguiente) => { 
    respuesta.status(400);
    respuesta.json({ error: "error en la petición" });
});

servidor.use((peticion, respuesta) => {
    respuesta.status(404);
    respuesta.json({ error: "recurso no encontrado" });
});

servidor.listen(process.env.PORT);
