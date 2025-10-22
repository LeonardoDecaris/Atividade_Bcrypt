const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const userModel = require('../model/user_model'); 

router.post('/', async (req, res) => {
    try {
        const { username, name, email, password } = req.body;
        if (!username || !email || !password) {
            return res.status(400).json({ message: 'username, email e password são obrigatórios.' });
        }

        const existing = userModel.findByUsername(username);
        if (existing) return res.status(400).json({ message: 'Username já existe.' });

        const passwordHash = await bcrypt.hash(password, 10);
        const created = userModel.addUser({ username, name, email, passwordHash });

        return res.status(201).json({ message: 'Usuário criado com sucesso.', user: created });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: 'Erro interno.' });
    }
});

router.get('/', (req, res) => {
    const all = userModel.getAll();
    res.json({ users: all });
});

router.get('/:id', (req, res) => {
    const user = userModel.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'Usuário não encontrado.' });

    res.json({ user });
});

module.exports = router;