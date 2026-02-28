import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

import authRoutes from './routes/auth.routes.js';   
import tasksRoutes from './routes/tasks.routes.js';
import categoriesRoutes from './routes/categories.routes.js';

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

//Rutas

app.use('/api/auth', authRoutes);
app.use('/api/tasks', tasksRoutes);
app.use('/api/categories', categoriesRoutes);

app.get('/api/status', (req, res) => {
    res.json({ status: 200, message: 'El servidor esta funcionando' });
});

const PORT = 4000;

app.listen(PORT, () => {
    console.log(`Servidor corriendo en el puerto: ${PORT}`);
});