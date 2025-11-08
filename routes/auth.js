import express from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';

const router = express.Router();
const users = []; // тимчасово зберігаємо користувачів у масиві

// Регістрація
router.get('/register', (req, res) => res.render('register', { favicon: '/favicon.ico' }));

router.post('/register', async (req, res) => {
    const { username, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    users.push({ username, password: hashedPassword });
    res.redirect('/auth/login');
});

// Логін
router.get('/login', (req, res) => res.render('login', { favicon: '/favicon.ico' }));

router.post('/login', async (req, res) => {
    const { username, password } = req.body;
    const user = users.find(u => u.username === username);
    if (!user) return res.status(400).send('User not found');

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(400).send('Invalid password');

    const token = jwt.sign({ username }, 'secretKey', { expiresIn: '1h' });
    res.cookie('token', token, { httpOnly: true });
    res.redirect('/');
});

// Захищений маршрут
import { verifyToken } from '../middleware/auth.js';
router.get('/profile', verifyToken, (req, res) => {
    res.send(`Привіт, ${req.user.username}! Це ваш профіль.`);
});

export default router;
