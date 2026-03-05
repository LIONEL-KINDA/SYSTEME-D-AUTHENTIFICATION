//post data in database
import express from 'express';
import bcryptjs from 'bcryptjs';
import connectebd from '../serveur/base_donnee/bd.js';
const router = express.Router();
router.post('/envoie', async (req, res) => {
    const  {username,password}  = req.body;
    if (!username || !password) {
        return res.status(400).json({ error: 'Username and password are required' });
    } else {
        try {
            //hache password
            const salt =await bcryptjs.genSalt(10);
            const hachepass = await bcryptjs.hash(password, salt);
            const connection = await connectebd();
            const sql = 'INSERT INTO users (username, password) VALUES (?, ?)';
            await connection.execute(sql, [username, hachepass]);
            res.status(201).json({ message: 'User created successfully' });
        } catch (error) {
            console.error('Error inserting user into database:', error);
            res.status(500).json({ error: 'Internal server error' });
        }
    }
});
export default router;