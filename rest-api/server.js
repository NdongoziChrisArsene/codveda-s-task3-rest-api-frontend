const express = require('express');
const cors = require('cors');        
const app = express();
const PORT = 3000;
const userRoutes = require('./userRoutes');

app.use(cors({
  origin: 'http://127.0.0.1:5500'
}));

app.use(express.json());

app.use('/users', userRoutes);

app.get('/', (req, res) => {
    res.send('Server is running!');
});

app.use((req, res) => {
    res.status(404).json({ message: "Route not found" });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});