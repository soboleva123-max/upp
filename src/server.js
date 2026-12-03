const express = require('express');
const path = require('path');
const { initDatabase } = require('./models/initDatabase');
const apiRoutes = require('./routes/api');
const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json());
app.use(express.static(path.join(__dirname, '..', 'public')));
async function startServer() {
    try {
        await initDatabase();
        console.log('База данных готова');
        app.use('/api', apiRoutes);
        app.get('/', (req, res) => {
            res.sendFile(path.join(__dirname, '..', 'public', 'glavnaja.html'));
        });
        app.listen(PORT, () => {
            console.log(`Сервер запущен на http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error('Ошибка запуска сервера:', error);
    }
}
startServer();