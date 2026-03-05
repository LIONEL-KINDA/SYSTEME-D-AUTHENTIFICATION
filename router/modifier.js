//edite data in bd
import express from 'express';
import connectebd from '../serveur/base_donnee/bd.js';
const router = express.Router();
router.put('/modifier/:id', async (req, res) => {
    const { id } = req.params;
    const { username, password } = req.body;
    if (!username || !password){
        return res.status(400).json({ error: 'Username and password are required' });   
    } else {
        try {
            const connection = await connectebd();
            const sql='UPDATE users SET username = ?, password = ? WHERE id = ?';
            await connection.execute(sql, [username, password, id]);
            res.json({ message: 'User updated successfully' });
        } catch (error) {
            console.error('Error updating user in database:', error);
            res.status(500).json({ error: 'Internal server error' });
        }  
    } 
    });
export default router;
