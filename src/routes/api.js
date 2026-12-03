const express = require('express');
const router = express.Router();
const db = require('../models/database');
router.post('/register', (req, res) => {
    const { name, email, password } = req.body;
    db.run(
        'INSERT INTO users (name, email, password) VALUES (?, ?, ?)',
        [name, email, password],
        function(err) {
            if (err) {
                if (err.message.includes('UNIQUE constraint')) {
                    return res.json({ success: false, message: 'Email уже зарегистрирован' });
                }
                return res.json({ success: false, message: err.message });
            }
            res.json({ success: true, userId: this.lastID });
        }
    );
});
router.post('/login', (req, res) => {
    const { email, password } = req.body;
    db.get(
        'SELECT * FROM users WHERE email = ? AND password = ?',
        [email, password],
        (err, user) => {
            if (err) {
                return res.json({ success: false, message: err.message });
            }
            if (user) {
                res.json({ success: true, user: { id: user.id, name: user.name } });
            } else {
                res.json({ success: false, message: 'Неверный email или пароль' });
            }
        }
    );
});
module.exports = router;