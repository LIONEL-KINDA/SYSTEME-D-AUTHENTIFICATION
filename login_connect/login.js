import express from 'express';
import connectebd from '../serveur/base_donnee/bd.js';
const router = express.Router();
router.post('/login', async (req, res) => {
    const { username, password } = req.body;
    if (!username || !password) {
        return res.status(400).json({ error: 'Username and password are required' });
    } else {
        try{
            const connection = await connectebd();
            const sql= 'SELECT * FROM users WHERE username = ? AND password = ?';
            const [rows] = await connection.execute(sql, [username, password]);
            if (rows.length > 0){
                res.status(200).json({message:"voici la personne trouver", user: rows[0]});
            } else {
                res.status(401).json({ error: 'Invalid username or password' });
            }
        }
        catch (error) {
            console.error('Error querying database:', error);
            res.status(500).json({ error: 'Internal server error' });
        }
    }
});
export default router;