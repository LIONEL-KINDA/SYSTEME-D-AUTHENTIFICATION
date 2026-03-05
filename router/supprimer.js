import express from 'express';
import connectebd from '../serveur/base_donnee/bd.js';
const router = express.Router();
router.delete('/supprimer/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const connection = await connectebd();
        const sql = 'DELETE FROM users WHERE id = ?';
        await connection.execute(sql, [id]);
        res.json({ message: 'User deleted successfully' });
    } catch (error) {
        console.error('Error deleting user from database:', error);
        res.status(500).json({ error: 'Internal server error' });
    }   
});
export default router;