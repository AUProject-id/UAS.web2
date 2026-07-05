const express = require('express');
const cors = require('cors');
const { sequelize, Recipe, Comment } = require('./models');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 8000;

app.use(cors({ origin: '*', methods: ['GET', 'POST', 'PUT', 'DELETE'], allowedHeaders: ['Content-Type', 'Authorization'] }));
app.use(express.json());

sequelize.sync({ alter: true })
    .then(() => console.log('[DATABASE] Sukses sinkronisasi tabel resep & komentar!'))
    .catch(err => console.log('[DATABASE ERROR] Gagal: ' + err));

// API CRUD RESEP
app.post('/api/recipes', async (req, res) => {
    try { res.status(201).json(await Recipe.create(req.body)); } catch (e) { res.status(500).json({ error: e.message }); }
});
app.get('/api/recipes', async (req, res) => {
    try { res.json(await Recipe.findAll()); } catch (e) { res.status(500).json({ error: e.message }); }
});
app.get('/api/recipes/:id', async (req, res) => {
    try { const r = await Recipe.findByPk(req.params.id, { include: Comment }); if (!r) return res.status(404).json({ message: 'Tidak ditemukan' }); res.json(r); } catch (e) { res.status(500).json({ error: e.message }); }
});
app.put('/api/recipes/:id', async (req, res) => {
    try { const r = await Recipe.findByPk(req.params.id); if (!r) return res.status(404).json({ message: 'Tidak ditemukan' }); await r.update(req.body); res.json(r); } catch (e) { res.status(500).json({ error: e.message }); }
});
app.delete('/api/recipes/:id', async (req, res) => {
    try { const r = await Recipe.findByPk(req.params.id); if (!r) return res.status(404).json({ message: 'Tidak ditemukan' }); await r.destroy(); res.json({ message: 'Dihapus' }); } catch (e) { res.status(500).json({ error: e.message }); }
});

// API CRUD KOMENTAR
app.post('/api/recipes/:recipeId/comments', async (req, res) => {
    try { res.status(201).json(await Comment.create({ ...req.body, recipeId: req.params.recipeId })); } catch (e) { res.status(500).json({ error: e.message }); }
});
app.delete('/api/comments/:id', async (req, res) => {
    try { const c = await Comment.findByPk(req.params.id); if (!c) return res.status(404).json({ message: 'Tidak ditemukan' }); await c.destroy(); res.json({ message: 'Dihapus' }); } catch (e) { res.status(500).json({ error: e.message }); }
});

app.get('/', (req, res) => res.send('Server Backend DapurKita Berhasil Berjalan di Port 8000!'));
app.listen(PORT, () => console.log(`Server berjalan dengan aman di http://localhost:${PORT}`));