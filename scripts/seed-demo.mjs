import Database from 'better-sqlite3';
import fs from 'fs';
import path from 'path';
const p=process.env.DATABASE_PATH||'./data/hotwheels.db';fs.mkdirSync(path.dirname(p),{recursive:true});const db=new Database(p);
db.exec(`CREATE TABLE IF NOT EXISTS records (id INTEGER PRIMARY KEY AUTOINCREMENT,network TEXT NOT NULL CHECK(network IN ('Alfamart','Alfamidi','Indomaret')),location TEXT NOT NULL,stock INTEGER NOT NULL DEFAULT 0,note TEXT DEFAULT '',recorded_at TEXT NOT NULL,custom_data TEXT NOT NULL DEFAULT '{}');CREATE TABLE IF NOT EXISTS columns (id INTEGER PRIMARY KEY AUTOINCREMENT,name TEXT NOT NULL UNIQUE,field_key TEXT NOT NULL UNIQUE,type TEXT NOT NULL DEFAULT 'text',created_at TEXT NOT NULL);`);
const ins=db.prepare('INSERT INTO records (network,location,stock,note,recorded_at,custom_data) VALUES (?,?,?,?,?,?)');
const now=new Date(); const pad=n=>String(n).padStart(2,'0'); const stamp=`${now.getFullYear()}-${pad(now.getMonth()+1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
ins.run('Alfamart','Alfamart Kemang 01',8,'Demo data',stamp,'{}');ins.run('Alfamidi','Alfamidi Tebet 02',25,'Demo data',stamp,'{}');ins.run('Indomaret','Indomaret Pancoran 03',0,'Demo data',stamp,'{}');
console.log('3 demo records inserted');db.close();
