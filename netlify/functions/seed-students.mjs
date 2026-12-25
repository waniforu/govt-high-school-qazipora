
import {db,json,body} from "./_auth.mjs";
// One-time seed: POST {token, students:[...]} with header x-seed-token = env SEED_TOKEN. Never commit student data.
const MAP={pen:'pen',admissionNumber:'admission_number',name:'name',classLevel:'class_level',section:'section',gender:'gender',guardianName:'guardian_name',motherName:'mother_name',category:'category',minorityGroup:'minority_group',bplBeneficiary:'bpl_beneficiary',cwsn:'cwsn',impairmentType:'impairment_type',isRepeater:'is_repeater',suspectedDuplicate:'suspected_duplicate',entryStatus:'entry_status',initialisedAtSdms:'initialised_at_sdms',stateCode:'state_code',aadhaarLast4:'aadhaar_last4',aadhaarName:'aadhaar_name',aadhaarValidationStatus:'aadhaar_validation_status',mbuStatus:'mbu_status',apaarId:'apaar_id',apaarStatus:'apaar_status',dateOfBirth:'date_of_birth',parentMobile:'parent_mobile',rollNumber:'roll_number',village:'village',status:'status'};
export default async req=>{if(req.method!=="POST")return json({error:"POST only"},405);
 if(!process.env.SEED_TOKEN||req.headers.get('x-seed-token')!==process.env.SEED_TOKEN)return json({error:"Forbidden"},403);
 const b=await body(req);const list=b.students||[];if(!Array.isArray(list)||!list.length)return json({error:"students[] required"},400);
 const d=db();let n=0;
 for(const s of list){const v=k=>s[Object.keys(MAP).find(x=>MAP[x]===k)]??'';
  await d.sql`INSERT INTO students(pen,admission_number,name,class_level,section,gender,guardian_name,mother_name,category,minority_group,bpl_beneficiary,cwsn,impairment_type,is_repeater,suspected_duplicate,entry_status,initialised_at_sdms,state_code,aadhaar_last4,aadhaar_name,aadhaar_validation_status,mbu_status,apaar_id,apaar_status,date_of_birth,parent_mobile,roll_number,village,status)
  VALUES(${v('pen')},${v('admission_number')},${v('name')},${Number(v('class_level'))||null},${v('section')},${v('gender')},${v('guardian_name')},${v('mother_name')},${v('category')},${v('minority_group')},${v('bpl_beneficiary')},${v('cwsn')},${v('impairment_type')},${v('is_repeater')},${v('suspected_duplicate')},${v('entry_status')},${v('initialised_at_sdms')},${v('state_code')},${v('aadhaar_last4')},${v('aadhaar_name')},${v('aadhaar_validation_status')},${v('mbu_status')},${v('apaar_id')},${v('apaar_status')},${v('date_of_birth')},${v('parent_mobile')},${v('roll_number')},${v('village')},${v('status')})
  ON CONFLICT(pen) DO UPDATE SET name=EXCLUDED.name,class_level=EXCLUDED.class_level,section=EXCLUDED.section,updated_at=now()`;n++}
 const c=await d.sql`SELECT count(*)::int AS n FROM students`;
 return json({ok:true,seeded:n,total:c[0].n})};
