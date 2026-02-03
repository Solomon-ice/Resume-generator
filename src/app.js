import express from 'express';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import cors from 'cors';

import authRoutes from './routes/auth.routes.js'

const app = express();

app.use(express.json())
app.use(cors());

app.use('/api/auth', authRoutes)

app.get('/', (req,res) => {
    res.json({message: 'Resume Server is runnnnninggggggggg. Where????????????????. I dont knowwww'})
})

export default app;