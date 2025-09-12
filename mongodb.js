import { MongoClient, ObjectId } from "mongodb";

const urlMongo = process.env.MONGO_URL;

MongoClient.connect(urlMongo) 
    .then(conexion => {
        let coleccion = conexion.db("colores").collection("colores");

        coleccion.find().toArray() 
            .then(resultado => {
                console.log(resultado);
                conexion.close();
            })
    })