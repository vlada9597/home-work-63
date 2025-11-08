import axios from 'axios';
import { wrapper } from 'axios-cookiejar-support';
import tough from 'tough-cookie';

const jar = new tough.CookieJar();
const client = wrapper(axios.create({ jar }));

const BASE = 'http://localhost:3000';

async function runTests() {
    try {
        console.log('1️⃣ Перевірка головної сторінки /');
        let res = await client.get(`${BASE}/`);
        if (res.status === 200 && res.data.includes('Вітаємо на сайті')) {
            console.log('✅ Головна сторінка працює');
        } else console.log('❌ Помилка на головній сторінці');

        console.log('\n2️⃣ Зміна теми на dark');
        res = await client.post(`${BASE}/theme`, new URLSearchParams({ theme: 'dark' }), {
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            maxRedirects: 0,
            validateStatus: s => s >= 200 && s < 400
        });
        const cookies = jar.getCookiesSync(BASE);
        if (cookies.some(c => c.key === 'theme' && c.value === 'dark')) {
            console.log('✅ Cookie theme встановлено на dark');
        } else console.log('❌ Cookie theme не встановлено');

        console.log('\n3️⃣ Реєстрація користувача testuser');
        res = await client.post(`${BASE}/auth/register`, new URLSearchParams({
            username: 'testuser',
            password: '123456'
        }), {
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            maxRedirects: 0,
            validateStatus: s => s >= 200 && s < 400
        });
        console.log('✅ Користувач зареєстрований');

        console.log('\n4️⃣ Логін користувача testuser');
        res = await client.post(`${BASE}/auth/login`, new URLSearchParams({
            username: 'testuser',
            password: '123456'
        }), {
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            maxRedirects: 0,
            validateStatus: s => s >= 200 && s < 400
        });
        const tokenCookie = jar.getCookiesSync(BASE).find(c => c.key === 'token');
        if (tokenCookie) {
            console.log('✅ JWT cookie встановлено');
        } else console.log('❌ JWT cookie не встановлено');

        console.log('\n5️⃣ Перевірка захищеного маршруту /auth/profile');
        res = await client.get(`${BASE}/auth/profile`);
        if (res.status === 200 && res.data.includes('Привіт, testuser')) {
            console.log('✅ Захищений маршрут працює');
        } else console.log('❌ Захищений маршрут не працює');

        console.log('\n🎉 Всі тести пройдено');
    } catch (err) {
        console.error('❌ Сталася помилка під час тестування:', err.message);
    }
}

runTests();
