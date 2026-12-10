import nodemailer from 'nodemailer';
import { NextRequest,NextResponse } from 'next/server';
import { z } from 'zod';
export const runtime='nodejs';
export const dynamic='force-dynamic';
const optional=(max:number)=>z.string().trim().max(max).optional().default('');
const schema=z.object({name:z.string().trim().min(2).max(120),email:z.string().trim().email().max(254),phone:optional(35),company:optional(160),projectType:z.string().trim().min(1).max(100),service:optional(200),lod:optional(50),standards:optional(100),timeline:optional(160),fileLink:optional(500),message:z.string().trim().min(10).max(5000),website:optional(200)});
// Best-effort per-instance throttling. Configure a shared edge/WAF rate limit for production.
const windows=new Map<string,{count:number;until:number}>();
function limited(key:string){const now=Date.now();if(windows.size>1000)windows.forEach((v,k)=>{if(v.until<=now)windows.delete(k)});if(windows.size>=5000&&!windows.has(key))return true;const record=windows.get(key);if(!record||record.until<=now){windows.set(key,{count:1,until:now+600000});return false;}record.count++;return record.count>5;}
export async function POST(request:NextRequest){try{
  if(!request.headers.get('content-type')?.includes('application/json'))return NextResponse.json({error:'Expected JSON'},{status:415});
  const origin=request.headers.get('origin');if(origin&&origin!==request.nextUrl.origin&&origin!==process.env.NEXT_PUBLIC_SITE_URL)return NextResponse.json({error:'Invalid origin'},{status:403});
  const raw=await request.text();if(raw.length>20000)return NextResponse.json({error:'Request too large'},{status:413});
  let body:unknown;try{body=JSON.parse(raw)}catch{return NextResponse.json({error:'Invalid JSON'},{status:400})}
  const result=schema.safeParse(body);if(!result.success)return NextResponse.json({error:'Check the required fields'},{status:400});
  const d=result.data;if(d.website)return NextResponse.json({message:'Received'});
  const key=request.headers.get('x-forwarded-for')?.split(',')[0]?.trim()||'unknown';if(limited(key))return NextResponse.json({error:'Too many requests'},{status:429,headers:{'Retry-After':'600'}});
  const {EMAIL_USER,EMAIL_PASS,EMAIL_HOST,EMAIL_PORT,EMAIL_SECURE,EMAIL_FROM,EMAIL_TO}=process.env;
  if(!EMAIL_USER||!EMAIL_PASS)return NextResponse.json({error:'Email service unavailable'},{status:503});
  const port=Number(EMAIL_PORT||587);
  const transporter=nodemailer.createTransport({host:EMAIL_HOST||'smtp.gmail.com',port,secure:EMAIL_SECURE===undefined?port===465:EMAIL_SECURE==='true',auth:{user:EMAIL_USER,pass:EMAIL_PASS},connectionTimeout:10000,greetingTimeout:10000,socketTimeout:15000});
  // Plain-text mail avoids injecting untrusted HTML. Reply-To uses validated email.
  const text=Object.entries(d).filter(([k,v])=>k!=='website'&&v).map(([k,v])=>k+': '+v).join('\n\n');
  await transporter.sendMail({from:EMAIL_FROM||EMAIL_USER,to:EMAIL_TO||'arteriobimsolution@gmail.com',replyTo:d.email,subject:'New Arterio BIM project brief',text});
  return NextResponse.json({message:'Email sent successfully'});
}catch(error){console.error('Contact delivery failed',error instanceof Error?error.name:'Unknown error');return NextResponse.json({error:'Unable to deliver your brief'},{status:500});}}
