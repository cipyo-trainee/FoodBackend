import express from 'express';
import type { Application, Request, Response } from 'express';

import dotenv from 'dotenv';

import { connectDB } from './config/db.js';




dotenv.config();

const app: Application = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());



// Root route
app.get('/', (req: Request, res: Response) => {
  res.send('Hello from Express + TypeScript!');
});

connectDB();

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
