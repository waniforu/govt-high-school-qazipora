
import {db,json,body,hash} from "./_auth.mjs";
export default async req=>{if(req.method!=="POST")return json({error:"POST only"},405);
 const b=await body(req);const name=(b.name||'').trim(),username=(b.username||'').trim().toLowerCase(),
 email=(b.email||'').trim().toLowerCase(),phone=(b.phone||'').trim(),pw=b.password||'';
 let role=['Admin','Teacher','Clerk','Viewer'].includes(b.role)?b.role:'Viewer';
 if(!name||!username||!email.includes('@')||pw.length<8)return json({error:"Name, username, valid email and password (8+ chars) required"},400);
 const boot=(process.env.BOOTSTRAP_ADMIN_EMAIL||'').toLowerCase();
 const approved=!!boot&&email===boot; if(approved)role='Admin';
 try{const r=await db().sql`INSERT INTO users(name,username,email,phone,role,approved,password_hash)
  VALUES(${name},${username},${email},${phone},${role},${approved},${hash(pw)}) RETURNING id,name,username,email,role,approved`;
  return json({ok:true,user:r[0],message:approved?"Admin account created. Please login.":"Account created. Awaiting school office approval."})}
 catch(e){return json({error:"Email or username already exists"},409)}};
