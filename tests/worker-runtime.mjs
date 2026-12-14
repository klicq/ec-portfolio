import { Miniflare, Response, convertV4MiniflareOptions } from 'miniflare'
import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
// Run the actual Wrangler bundle. Intercept every outbound request inside the simulator.
const config = JSON.parse(readFileSync('wrangler.jsonc', 'utf8'))
const src=readFileSync('src/google-form.mjs','utf8')
const form=src.match(/const form = '([^']+)'/)[1]
const questions=[...src.matchAll(/: '(\d+)'/g)].map(m=>m[1]);assert.equal(questions.length,7)
const calls=[]
let mode='success'
const page = '<form action="' + form + '/formResponse?hl=en">' +
  questions.map((id) => '<div data-params="[[' + id + ',null]]"></div>').join('') +
  '<input type="hidden" name="fbzx" value="-12501"></form>'
const engine=new Miniflare(convertV4MiniflareOptions({name:config.name,modules:true,script:readFileSync('.wrangler/local-check/worker.js','utf8'),compatibilityDate:config.compatibility_date,compatibilityFlags:config.compatibility_flags,
outboundService:async r=>{
 calls.push(r.method)
 if (mode==='redirect') return new Response(null, { status: 302, headers: { Location: 'https://other.example.test/' } })
 if (mode==='transient' && r.method==='GET') {
   mode='success'
   return new Response(null, {status:503})
 }
 if (r.method==='GET'&&r.url===form+'/viewform?hl=en') return new Response(page)
 if (r.method==='POST'&&r.url===form+'/formResponse?hl=en'){
   if(mode==='save-error')return new Response(null,{status:503})
   const data=new URLSearchParams(await r.text())
   assert.equal([...data.keys()].filter(s=>s.startsWith('entry.')).length,7)
   assert.equal(data.get('entry.'+questions[3]),'三件作品 — naïve')
   assert.equal(data.get('entry.'+questions[6]),'Simplified Chinese')
   return new Response('Your response has been recorded.')
 }
 return new Response('Unexpected backend',{status:500})
}}))
try{
const input={name:'Test Example',locale:'zh',message:'三件作品 — naïve',contact:'tester@example.test',method:'email',topic:'dispatch'}
for(const [url,expected] of [['https://extracompass.com',200],['https://ec-portfolio.example.test',503],['http://127.0.0.1:8877',503]]){
 const r=await engine.dispatchFetch(url+'/api/enquiry',{method:'POST',headers:{'Content-Type':'application/json',Origin:url},body:JSON.stringify(input)})
 console.log('Isolated Worker',r.status,'expected',expected)
 assert.equal(r.status,expected)
 assert.equal((await r.json()).sent,expected===200)
}
assert.deepEqual(calls,['GET','POST'])
mode = 'redirect'
const rejected = await engine.dispatchFetch('https://extracompass.com/api/enquiry', {
  method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(input),
})
assert.equal(rejected.status, 424)
assert.equal(rejected.headers.get('X-Enquiry-Stage'), 'read-redirect')
assert.deepEqual(calls, ['GET', 'POST', 'GET'])
console.log('Redirect rejected without a follow-up request.')
for (const [scenario, status, trace, stage] of [
  ['transient', 200, ['GET','GET','POST'], null],
  ['save-error', 424, ['GET','POST'], 'save-http-503'],
]) {
  mode=scenario
  calls.length=0
  // Give each scenario its own synthetic client so delivery checks do not
  // trip the five-attempt burst limit exercised separately in worker.test.
  const client = scenario === 'transient' ? '192.0.2.1' : '192.0.2.2'
  const r=await engine.dispatchFetch('https://extracompass.com/api/enquiry', {
    method:'POST',headers:{'Content-Type':'application/json','CF-Connecting-IP':client},body:JSON.stringify(input),
  })
  assert.equal(r.status,status)
  assert.equal(r.headers.get('X-Enquiry-Stage'),stage)
  assert.deepEqual(await r.json(),{sent:status===200})
  assert.deepEqual(calls,trace)
}
console.log('Mock form accepted 7 fields. Only a transient read retried. No duplicate saves or external requests.')
}finally{await engine.dispose()}
