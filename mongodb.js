import dotenv from "dotenv";
dotenv.config();

import { MongoClient, ObjectId } from "mongodb";

function conectar() {
    return MongoClient.connect(process.env.MONGO_URL);
}


export function leerColor() {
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
                if (conexion) {
                    conexion.close();
                }
            });
    });
}

export function borrarColor(id) {
    return new Promise((ok, ko) => {
        let conexion = null;
        conectar()
            .then(conexionMongo => {
                conexion = conexionMongo;
                let coleccion = conexion.db("colores").collection("colores");
                return coleccion.deleteOne({ _id: new ObjectId(id) });
            })
            .then(({ deletedCount }) => ok(deletedCount))
            .catch(() => ko({ error: "error en la base de datos" }))
            .finally(() => {
                if (conexion) {
                    conexion.close();
                }
            });
    });
}

export function crearColor(color) {
    return new Promise((ok, ko) => {
        let conexion = null;
        conectar()
            .then(conexionMongo => {
                conexion = conexionMongo;
                let coleccion = conexion.db("colores").collection("colores");
                return coleccion.insertOne(color);
            })
            .then(({ insertedId }) => ok(insertedId))
            .catch(() => ko({ error: "error en la base de datos" }))
            .finally(() => {
                if (conexion) {
                    conexion.close();
                }
            });
    });
}






/*
crearColor({ r: 0, g: 0, b: 0 })
    .then(x => console.log(x))
    .catch(x => console.log(x))
    */
