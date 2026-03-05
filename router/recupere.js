//get data
import express from 'express';
import connectebd from '../serveur/base_donnee/bd.js';
const router = express.Router();

router.get('/recupere', async (req, res) => {
    try {
        const connection = await connectebd();
        const [rows] = await connection.execute('SELECT * FROM users');
        res.json(rows);
    } catch (error) {
        console.error('Error fetching users from database:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

export default router;