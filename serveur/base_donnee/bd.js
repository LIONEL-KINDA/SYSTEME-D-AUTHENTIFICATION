//bd
import mysql from 'mysql2/promise';
export default async function connectebd() {
    const connection = await mysql.createConnection({
        host: 'localhost',
        user: 'root',
        password: '',
        database: 'authentification'
    });
    console.log("Connexion à la base de données réussie.");
    return connection;
}               
