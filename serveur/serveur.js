//crete express serveur
import express from 'express';
import connectebd from "./base_donnee/bd.js";
import createusers from "./base_donnee/createusers.js";
import envoirouter from '../router/envoie.js';
import recupere from '../router/recupere.js';
import modifier from '../router/modifier.js';
import supprimer from '../router/supprimer.js';
import login from '../login_connect/login.js';
const app = express();
const port = 3001;
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/api', envoirouter);
app.use('/api', recupere);
app.use('/api',modifier);
app.use('/api',supprimer);
app.use('/api', login);
//start serveur + bd
async function startServeur() {
    try { 
        await connectebd();
        console.log("Base de données connectée avec succès.");
        await createusers();
        console.log("Table 'users' créée avec succès.");
        app.listen(port, () => {
            console.log(`Serveur démarré sur le port http://localhost:${port}`);
        });

    }catch (error) {
        console.error("Erreur lors du démarrage du serveur :", error);
    }   
}
startServeur();