import { Miniflare, Response, convertV4MiniflareOptions } from 'miniflare'
import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
// Run the actual Wrangler bundle. Intercept every outbound request inside the simulator.
const config = JSON.parse(readFileSync('wrangler.jsonc', 'utf8'))
const src=readFileSync('src/google-form.mjs','utf8')
const form=src.match(/const form = '([^']+)'/)[1]
const questions=[...src.matchAll(/: '(\d+)'/g)].map(m=>m[1]);assert.equal(questions.length,7)
const calls=[]
let redirect=false
const page = '<form action="' + form + '/formResponse?hl=en">' +
  questions.map((id) => '<div data-params="[[' + id + ',null]]"></div>').join('') +
  '<input type="hidden" name="fbzx" value="-12501"></form>'
const engine=new Miniflare(convertV4MiniflareOptions({name:config.name,modules:true,script:readFileSync('.wrangler/local-check/worker.js','utf8'),compatibilityDate:config.compatibility_date,compatibilityFlags:config.compatibility_flags,
outboundService:async r=>{
 calls.push(r.method)
 if (redirect) return new Response(null, { status: 302, headers: { Location: 'https://other.example.test/' } })
 if (r.method==='GET'&&r.url===form+'/viewform?hl=en') return new Response(page)
 if (r.method==='POST'&&r.url===form+'/formResponse?hl=en'){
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
redirect = true
const rejected = await engine.dispatchFetch('https://extracompass.com/api/enquiry', {
  method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(input),
})
assert.equal(rejected.status, 502)
assert.deepEqual(calls, ['GET', 'POST', 'GET'])
console.log('Redirect rejected without a follow-up request.')
console.log('Mock form accepted 7 fields, no retries. Preview and local requests blocked before delivery. Zero external requests.')
}finally{await engine.dispose()}