import express from 'express';
import cookieParser from 'cookie-parser';
import path from 'path';
import { fileURLToPath } from 'url';

import authRoutes from './routes/auth.js';
import themeRoutes from './routes/theme.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

// EJS шаблони
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Глобальний middleware для favicon у всіх шаблонах
app.use((req, res, next) => {
    res.locals.favicon = '/favicon.ico';
    next();
});

// Роутинг
app.use('/auth', authRoutes);
app.use('/theme', themeRoutes);

// Головна сторінка
app.get('/', (req, res) => {
    res.render('index', { theme: req.cookies.theme || 'light', favicon: '/favicon.ico' });
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
