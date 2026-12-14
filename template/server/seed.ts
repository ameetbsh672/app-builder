import { db } from './db.ts';

// Safe to run repeatedly: empty the tables (children first), then fill them.
db.exec('DELETE FROM items;');
const add = db.prepare('INSERT INTO items(name) VALUES(?)');
for (const name of ['First sample item', 'A much longer sample item name that has to wrap on a narrow phone screen']) add.run(name);
