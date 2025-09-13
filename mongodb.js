import dotenv from "dotenv";
dotenv.config();

import { MongoClient, ObjectId } from "mongodb";

function conectar() {
    return MongoClient.connect(process.env.MONGO_URL);
}


function leerColores() {
    return new Promise((ok, ko) => {
        let conexion = null;
        conectar()
        .then(conexionMongo => {
            conexion = conexionMongo;
            let coleccion = conexion.db("colores").collection("colores");
            return coleccion.find({}).toArray();
        })
            .then(colores => ok(colores))
            .catch(() => ko({ error: "error en la base de datos" }))
            .finally(() => {
                if(conexion){
                    conexion.close();
                }
            });
    });
}


leerColores()
.then( x => console.log(x))
.catch(x => console.log(x))