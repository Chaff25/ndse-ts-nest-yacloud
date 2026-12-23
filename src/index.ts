import 'reflect-metadata';         

import express from 'express';
import mongoose from 'mongoose';
import booksRouter from './routes/books';

const app = express();
app.use(express.json());

app.use('/api/books', booksRouter);

const PORT = process.env.PORT || 3000;
const MONGO_URL = process.env.MONGO_URL || 'mongodb://localhost:27017/library';

async function start() {
  try {
    await mongoose.connect(MONGO_URL);
    app.listen(PORT, () => {
      console.log(`Server started on port ${PORT}`);
    });
  } catch (e) {
    console.error('Failed to start:', e);
  }
}

start();