
import {db,json,requireUser} from "./_auth.mjs";
export default async req=>{const u=await requireUser(req,true);
 if(!u)return json({error:"Login with an approved account required"},401);
 const rows=await db().sql`SELECT * FROM students ORDER BY class_level,section,name`;
 return json({ok:true,count:rows.length,students:rows})};
