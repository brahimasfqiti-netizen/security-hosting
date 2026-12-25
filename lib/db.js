import {mkdirSync} from 'node:fs';
import {randomBytes,createHash,scryptSync} from 'node:crypto';
import {cookies} from 'next/headers';
let d;
export function db(){
 if(d)return d;
 const {DatabaseSync}=process.getBuiltinModule('node:sqlite');
 // Vercel only lets us write in /tmp, and that is wiped regularly.
 const dir=process.env.VERCEL?'/tmp/data':'data';
 mkdirSync(dir,{recursive:true});d=new DatabaseSync(dir+'/app.db');
 d.exec(`PRAGMA journal_mode=WAL;PRAGMA busy_timeout=5000;
 CREATE TABLE IF NOT EXISTS users(id INTEGER PRIMARY KEY,name TEXT,email TEXT UNIQUE,pass TEXT);
 CREATE TABLE IF NOT EXISTS sessions(token TEXT PRIMARY KEY,user_id INTEGER,expires INTEGER);
 CREATE TABLE IF NOT EXISTS orders(id TEXT PRIMARY KEY,user_id INTEGER,plan TEXT,title TEXT,price INTEGER,name TEXT,email TEXT,notes TEXT,status TEXT DEFAULT 'pending payment',created TEXT DEFAULT CURRENT_TIMESTAMP);
 CREATE TABLE IF NOT EXISTS tickets(id INTEGER PRIMARY KEY,user_id INTEGER,email TEXT,subject TEXT,message TEXT,status TEXT DEFAULT 'open',created TEXT DEFAULT CURRENT_TIMESTAMP);`);
 d.exec("CREATE TABLE IF NOT EXISTS servers(id INTEGER PRIMARY KEY,name TEXT,host TEXT UNIQUE,kind TEXT)");
 d.exec("CREATE TABLE IF NOT EXISTS prices(id TEXT PRIMARY KEY,price INTEGER)");
 d.exec("CREATE TABLE IF NOT EXISTS panels(id INTEGER PRIMARY KEY,user_id INTEGER,name TEXT,address TEXT,ram TEXT,cpu TEXT,disk TEXT,url TEXT)");
 d.exec("CREATE TABLE IF NOT EXISTS reviews(user_id INTEGER PRIMARY KEY,stars INTEGER,text TEXT,created TEXT DEFAULT CURRENT_TIMESTAMP)");
 tester();
 return d;
}
// Shared test account, only while TESTER_PASSWORD is set.
function tester(){
 const p=process.env.TESTER_PASSWORD;
 if(!p){d.exec("DELETE FROM sessions WHERE user_id IN (SELECT id FROM users WHERE email='tester');DELETE FROM users WHERE email='tester'");return}
 const salt=randomBytes(16).toString('hex');
 d.prepare("INSERT INTO users(name,email,pass) VALUES('Tester','tester',?) ON CONFLICT(email) DO UPDATE SET pass=excluded.pass").run(salt+':'+scryptSync(p,salt,64).toString('hex'));
}
const hash=t=>createHash('sha256').update(t).digest('hex');
export async function user(){
 const t=(await cookies()).get('sid')?.value;
 return t?db().prepare('SELECT u.* FROM sessions s JOIN users u ON u.id=s.user_id WHERE token=? AND expires>?').get(hash(t),Date.now()):null;
}
export async function login(id){
 const t=randomBytes(32).toString('hex'),age=604800;
 db().prepare('INSERT INTO sessions VALUES(?,?,?)').run(hash(t),id,Date.now()+age*1000);
 (await cookies()).set('sid',t,{httpOnly:true,sameSite:'lax',secure:process.env.NODE_ENV==='production',maxAge:age,path:'/'});
}
export async function logout(){
 const c=await cookies(),t=c.get('sid')?.value;
 if(t)db().prepare('DELETE FROM sessions WHERE token=?').run(hash(t));
 c.delete('sid');
}
