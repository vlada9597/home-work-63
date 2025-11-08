import express from 'express';
const router = express.Router();

// GET форма вибору теми
router.get('/', (req, res) => {
    res.render('theme', { theme: req.cookies.theme || 'light', favicon: '/favicon.ico' });
});

// POST збереження теми в cookie
router.post('/', (req, res) => {
    const { theme } = req.body;
    res.cookie('theme', theme, { maxAge: 30*24*60*60*1000 }); // 30 днів
    res.redirect('/');
});

export default router;
