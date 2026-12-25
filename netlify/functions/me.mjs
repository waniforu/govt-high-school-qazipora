
import {json,requireUser} from "./_auth.mjs";
export default async req=>{const u=await requireUser(req,false);
 return u?json({ok:true,user:u}):json({error:"Not logged in"},401)};
