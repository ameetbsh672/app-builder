import express from 'express';
import { resolve } from 'node:path';
import { db } from './db.ts';

const app = express();
app.use(express.json());

app.get('/api/items', (_req, res) => { res.json(db.prepare('SELECT * FROM items ORDER BY id').all()); });

app.use('/api', (_req, res) => { res.sendStatus(404); });
app.use(express.static('dist'));
app.use((_req, res) => res.sendFile(resolve('dist/index.html')));
app.listen(Number(process.env.PORT ?? 3000));
