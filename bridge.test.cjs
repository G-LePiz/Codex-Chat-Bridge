const test = require('node:test')
const assert = require('node:assert/strict')
const code = require('node:fs').readFileSync(__dirname+'/plugins/codex-chat-bridge/skills/chat-bridge/SKILL.md','utf8').replace(/\r/g,'').split('```js\n')[1].split('```')[0]
const bridge = Function(code+'\nreturn bridge')()
function setup() {
  const row = {hostId:'local',kind:'codex',projectId:'P',status:'idle'}
  const peer = {...row,id:'b',title:'test'}
  const rows = [{...row,id:'a'},peer,{...peer,id:'c',projectId:'Q'}]
  const sent = [], turns = []
  const api = {}
  for (const [name,handle] of Object.entries({
    list_threads: p=>p.cursor ? {threads:rows.slice(1)} : {threads:[rows[0]],nextCursor:'2'},
    read_thread: p=>{const t=rows.find(r=>r.id===p.threadId);return {thread:{...t,status:{type:t.status}},turns}},
    send_message_to_thread: p=>{sent.push(p);return {threadId:p.threadId}}
  })) api['mcp__codex_app__'+name]=async p=>({content:[{text:JSON.stringify(handle(p))}]})
  return {rows,sent,turns,run:p=>bridge(api,'a',p)}
}
const ask={action:'ask',title:'test',question:'Q'}
test('scope and ambiguous titles',async()=>{
  const {run,rows,sent}=setup()
  assert.deepEqual((await run({action:'list'})).map(t=>t.id),['b'])
  for(const id of ['a','c']) assert.equal((await run({...ask,id})).state,'select')
  rows.push({...rows[1],id:'d'})
  assert.equal((await run(ask)).state,'select')
  rows[0].projectId=null
  await assert.rejects(run(ask))
  assert.equal(sent.length,0)
})
test('busy',async()=>{
  const {run,rows,sent}=setup()
  rows[1].status='active'
  assert.equal((await run(ask)).state,'busy')
  assert.equal(sent.length,0)
})
test('only correlated completed final answer, no resend',async()=>{
  const {run,sent,turns}=setup()
  const {key,id}=await run(ask)
  assert.ok(sent[0].prompt.includes('[CB:'+key+']'))
  const check={action:'check',key,id}
  const reply=(k,phase='final_answer',status='completed')=>({status,items:[{type:'agentMessage',phase,text:'[CB:'+k+']\nA'}]})
  turns.push(reply('other'),reply(key,'commentary'),reply(key,'final_answer','failed'))
  assert.equal((await run(check)).state,'unconfirmed')
  turns.push(reply(key))
  assert.equal((await run(check)).answer,'A')
  assert.equal(sent.length,1)
})
test('filtered list and unique partial title',async()=>{
  const {run,rows,sent}=setup()
  rows[1].title='로그인 설계 ABC'
  const title='  설계   ab '
  assert.deepEqual((await run({action:'list',title})).map(t=>t.id),['b'])
  assert.equal(sent.length,0)
  assert.equal((await run({...ask,title})).state,'sent')
  assert.equal(sent[0].threadId,'b')
})
test('ambiguous fragments and empty titles do not send, exact title wins',async()=>{
  const {run,rows,sent}=setup()
  rows.push({...rows[1],id:'d',title:'TEST branch'})
  for(const title of ['te',' ','no such chat']) assert.equal((await run({...ask,title})).state,'select')
  assert.equal(sent.length,0)
  assert.equal((await run(ask)).id,'b')
  assert.equal((await run({...ask,id:'d'})).id,'d')
  assert.deepEqual(sent.map(p=>p.threadId),['b','d'])
})
test('missing receipt does not retry',async()=>{
  const {run,sent}=setup()
  await assert.rejects(run({action:'check',id:'b'}))
  assert.equal(sent.length,0)
})
