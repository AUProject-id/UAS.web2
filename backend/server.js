const express = require('express');
const cors = require('cors');
const { sequelize, Recipe, Comment } = require('./models');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 8000;

app.use(cors({
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());

// Sinkronisasi otomatis tabel ke PostgreSQL
sequelize.sync({ alter: true })
    .then(() => console.log('[DATABASE] Sukses sinkronisasi tabel resep & komentar!'))
    .catch(err => console.log('[DATABASE ERROR] Gagal sinkronisasi: ' + err));

// --- API CRUD RESEP ---
app.post('/api/recipes', async (req, res) => {
    try {
        const { title, ingredients, steps } = req.body;
        const newRecipe = await Recipe.create({ title, ingredients, steps });
        res.status(201).json(newRecipe);
    } catch (error) { res.status(500).json({ error: error.message }); }
});

app.get('/api/recipes', async (req, res) => {
    try {
        const recipes = await Recipe.findAll();
        res.json(recipes);
    } catch (error) { res.status(500).json({ error: error.message }); }
});

app.get('/api/recipes/:id', async (req, res) => {
    try {
        const recipe = await Recipe.findByPk(req.params.id, { include: Comment });
        if (!recipe) return res.status(404).json({ message: 'Resep tidak ditemukan' });
        res.json(recipe);
    } catch (error) { res.status(500).json({ error: error.message }); }
});

app.put('/api/recipes/:id', async (req, res) => {
    try {
        const { title, ingredients, steps } = req.body;
        const recipe = await Recipe.findByPk(req.params.id);
        if (!recipe) return res.status(404).json({ message: 'Resep tidak ditemukan' });
        await recipe.update({ title, ingredients, steps });
        res.json({ message: 'Resep berhasil diperbarui', recipe });
    } catch (error) { res.status(500).json({ error: error.message }); }
});

app.delete('/api/recipes/:id', async (req, res) => {
    try {
        const recipe = await Recipe.findByPk(req.params.id);
        if (!recipe) return res.status(404).json({ message: 'Resep tidak ditemukan' });
        await recipe.destroy();
        res.json({ message: 'Resep berhasil dihapus' });
    } catch (error) { res.status(500).json({ error: error.message }); }
});

// --- API CRUD KOMENTAR ---
app.post('/api/recipes/:recipeId/comments', async (req, res) => {
    try {
        const { username, comment_text } = req.body;
        const newComment = await Comment.create({ username, comment_text, recipeId: req.params.recipeId });
        res.status(201).json(newComment);
    } catch (error) { res.status(500).json({ error: error.message }); }
});

app.delete('/api/comments/:id', async (req, res) => {
    try {
        const comment = await Comment.findByPk(req.params.id);
        if (!comment) return res.status(404).json({ message: 'Komentar tidak ditemukan' });
        await comment.destroy();
        res.json({ message: 'Komentar berhasil dihapus' });
    } catch (error) { res.status(500).json({ error: error.message }); }
});

app.get('/', (req, res) => {
    res.send('Server Backend DapurKita Berhasil Berjalan di Port 8000!');
});

app.listen(PORT, () => {
    console.log(`Server berjalan dengan aman di http://localhost:${PORT}`);
});