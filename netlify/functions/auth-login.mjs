
import {db,json,body,verify,token} from "./_auth.mjs";
export default async req=>{if(req.method!=="POST")return json({error:"POST only"},405);
 const b=await body(req);const email=(b.email||'').trim().toLowerCase();
 const r=await db().sql`SELECT * FROM users WHERE email=${email}`;const u=r[0];
 if(!u||!verify(b.password||'',u.password_hash))return json({error:"Invalid email or password"},401);
 const{password_hash,...safe}=u;return json({ok:true,token:token(u),user:safe})};
