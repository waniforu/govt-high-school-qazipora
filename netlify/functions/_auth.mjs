
import { getDatabase } from "@netlify/database";
import crypto from "node:crypto";
export const db=()=>getDatabase();
export const json=(o,s=200)=>new Response(JSON.stringify(o),{status:s,headers:{"content-type":"application/json","cache-control":"no-store"}});
export async function body(req){try{return await req.json()}catch{return{}}}
export function hash(pw){const salt=crypto.randomBytes(16).toString('hex');const h=crypto.scryptSync(pw,salt,64).toString('hex');return `scrypt:${salt}:${h}`}
export function verify(pw,stored){try{const[,salt,h]=stored.split(':');const c=crypto.scryptSync(pw,salt,64);return crypto.timingSafeEqual(c,Buffer.from(h,'hex'))}catch{return false}}
const secret=()=>process.env.OFFICE_JWT_SECRET||process.env.NETLIFY_DB_URL||'';
export function token(u){const p=Buffer.from(JSON.stringify({sub:u.id,email:u.email,role:u.role,approved:u.approved,exp:Date.now()+7*864e5})).toString('base64url');
 const sig=crypto.createHmac('sha256',secret()).update(p).digest('base64url');return p+'.'+sig}
export async function bootstrapAdmin(u){
 const boot=(process.env.BOOTSTRAP_ADMIN_EMAIL||'').trim().toLowerCase();
 if(u&&boot&&(u.email||'').trim().toLowerCase()===boot&&(!u.approved||u.role!=='Admin')){
  const r=await db().sql`UPDATE users SET approved=true,role='Admin' WHERE id=${u.id} RETURNING id,name,username,email,phone,role,approved`;
  if(r[0])return{...u,...r[0]}}
 return u}
export async function requireUser(req,approved=true){
 const t=(req.headers.get('authorization')||'').replace('Bearer ','');if(!t||!secret())return null;
 const[p,sig]=t.split('.');const exp=crypto.createHmac('sha256',secret()).update(p||'').digest('base64url');
 if(!sig||sig.length!==exp.length||!crypto.timingSafeEqual(Buffer.from(sig),Buffer.from(exp)))return null;
 let c;try{c=JSON.parse(Buffer.from(p,'base64url'))}catch{return null}
 if(!c.exp||c.exp<Date.now())return null;
 const rows=await db().sql`SELECT id,name,username,email,phone,role,approved FROM users WHERE id=${c.sub}`;
 let u=rows[0];if(!u)return null;u=await bootstrapAdmin(u);
 if(approved&&!u.approved)return null;return u}
