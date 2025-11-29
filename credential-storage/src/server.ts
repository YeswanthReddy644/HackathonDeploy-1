import express from 'express';
import { json } from 'body-parser';
import { setRoutes } from './routes/credentials.routes';
import { getStorageAdapter } from './storage';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(json());

// Set up routes
setRoutes(app);

// Connect to storage
const storageAdapter = getStorageAdapter();
storageAdapter.connect();

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});