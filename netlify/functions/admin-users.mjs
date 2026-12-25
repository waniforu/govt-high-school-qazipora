
import {db,json,body,requireUser} from "./_auth.mjs";
export default async req=>{const u=await requireUser(req,true);
 if(!u||u.role!=="Admin")return json({error:"Admin only"},403);
 if(req.method==="GET"){const users=await db().sql`SELECT id,name,username,email,phone,role,approved,created_at FROM users ORDER BY created_at`;
  return json({ok:true,users})}
 const b=await body(req);const role=['Admin','Teacher','Clerk','Viewer'].includes(b.role)?b.role:null;
 const r=role?await db().sql`UPDATE users SET approved=${!!b.approved},role=${role} WHERE id=${b.id} RETURNING id,name,email,role,approved`
  :await db().sql`UPDATE users SET approved=${!!b.approved} WHERE id=${b.id} RETURNING id,name,email,role,approved`;
 return json({ok:true,user:r[0]})};
