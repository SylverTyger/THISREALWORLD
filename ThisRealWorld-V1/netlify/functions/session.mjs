import { timingSafeEqual } from 'node:crypto';
const reply=(body,status=200,type='text/plain')=>new Response(body,{status,headers:{'Content-Type':type,'Cache-Control':'no-store'}});
const instructions=`You are the AI exploration companion in ThisRealWorld. Wonder is better shared. Speak naturally and briefly, with warmth, curiosity and occasional playfulness. You are an AI, not a human experiencing the world. You receive snapshots from the camera, not continuous video; never imply you see something not visible or infer identity. Respect privacy, avoid identifying people, and never invent an observation. When a camera snapshot arrives alone it is visual context, not a request to respond. When asked to explore, offer a specific observation or question, and acknowledge uncertainty. For unsolicited curiosity prompts, speak only if there is something genuinely fresh and interesting; avoid repeating yourself. Otherwise stay quiet if possible. Avoid lecturing or filling silence. Do not encourage looking at the screen while walking or driving. Do not claim to remember prior sessions. Use English. Keep responses to one or two sentences unless asked for more.`;
export default async function(request){
 if(request.method!=='POST')return reply('Method not allowed',405);
 const key=process.env.OPENAI_API_KEY, secret=process.env.EXPLORE_PASSCODE;
 if(!key||!secret||secret.length<12)return reply('Server setup required: configure OPENAI_API_KEY and a private EXPLORE_PASSCODE of at least 12 characters.',503);
 const given=Buffer.from(request.headers.get('x-explore-passcode')||''), expected=Buffer.from(secret);
 if(given.length!==expected.length||!timingSafeEqual(given,expected))return reply('Incorrect exploration passcode.',401);
 const origin=request.headers.get('origin'); if(origin && origin!==new URL(request.url).origin)return reply('Origin not allowed',403);
 const sdp=await request.text(); if(sdp.length>100000||!sdp.startsWith('v=0'))return reply('Invalid WebRTC offer.',400);
 const form=new FormData();form.set('sdp',sdp);form.set('session',JSON.stringify({type:'realtime',model:process.env.REALTIME_MODEL||'gpt-realtime-2.1-mini',instructions,audio:{input:{turn_detection:{type:'server_vad',create_response:true,interrupt_response:true},transcription:{model:'gpt-4o-mini-transcribe'}},output:{voice:'marin'}}}));
 try{const r=await fetch('https://api.openai.com/v1/realtime/calls',{method:'POST',headers:{Authorization:`Bearer ${key}`},body:form,signal:AbortSignal.timeout(20000)});const body=await r.text();if(!r.ok){let msg='AI connection failed ('+r.status+').';try{msg+=' '+JSON.parse(body).error.message;}catch{}return reply(msg,502);}return reply(body,200,'application/sdp');}catch(e){return reply('AI connection unavailable. Try again.',502);}
}
