const express = require('express');
const router = express.Router();
let users = require('./users'); 

// READ ALL - GET /users  
router.get('/', (req, res) => {
    res.status(200).json(users);
});

// READ ONE - GET /users/:id 
router.get('/:id', (req, res) => {
    const user = users.find(u => u.id === parseInt(req.params.id));

    if (!user) {
        return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json(user);
});

// CREATE - POST /users 
router.post('/', (req, res) => {
    if (!req.body) {
        return res.status(404).json({message: "Request body is missing"});
    }

    const { name, email } = req.body;

    if (!name || ! email) {
        return res.status(404).json({ message: "Name and email are required" });
    }

    const newUser = {
        id: users.length + 1,
        name,
        email
    };

    users.push(newUser);
    res.status(201).json(newUser);
});

// UPDATE - PUT /users/:id 
router.put('/:id', (req, res) => {
    const user = users.find(u => u.id === parseInt(req.params.id));

    if (!user) {
        return res.status(404).json({ message: "User not found" });
    }

    if (!req.body) {
        return res.status(404).json({ message: "Request body is missing" });
    }

    const { name, email } = req.body;
    if (name) user.name = name;
    if (email) user.email = email;

    res.status(200).json(user);
});

// DELETE - DELETE /users/:id 
router.delete('/:id', (req, res) => {
    const index = users.findIndex(u => u.id === parseInt(req.params.id)); 

    if (index === -1) {
        return res.status(404).json({ message: "User not found" });
    }

    users.splice(index, 1);
    res.status(200).json({ message: "User deleted successfully" });
});

module.exports = router

