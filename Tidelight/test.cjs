const {chromium}=require('playwright'),assert=require('node:assert/strict'),url=require('node:url').pathToFileURL(process.cwd()+'/index.html').href;
(async()=>{let b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
try{let p=await b.newPage({viewport:{width:1280,height:800},hasTouch:true}),errs=[];
p.on('pageerror',e=>{console.log(e.message);errs.push(e.message)});
await p.goto(url);await p.waitForTimeout(400);
const get=()=>p.evaluate(()=>[level,v,path.length]);let init=await get();
await p.keyboard.press('ArrowRight');await p.keyboard.press('Enter');assert.notDeepEqual(await get(),init);await p.keyboard.press('z');assert.deepEqual(await get(),init);
await p.click('#hint');let goal=await p.evaluate(()=>hinted);
await p.mouse.move(400,330);assert.equal(await p.evaluate(()=>focus===hinted&&preview===P.effect[hinted]),true)
await p.keyboard.press('Enter');assert.equal(await p.evaluate(()=>path.at(-1)),goal)
await p.keyboard.press('z');assert.deepEqual(await get(),init)
await p.setViewportSize({width:360,height:740});await p.waitForTimeout(300)
let pos=await p.evaluate(()=>{let a=tiles[4].g.position.clone();a.y+=.16;a.project(camera);let r=renderer.domElement.getBoundingClientRect();return {x:r.left+(1+a.x)*r.width/2,y:r.top+(1-a.y)*r.height/2}})
let session=await p.context().newCDPSession(p)
await session.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[pos]});await p.waitForTimeout(500)
await session.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await p.waitForTimeout(150)
assert.deepEqual(await get(),init);assert.equal(await p.evaluate(()=>focus===4&&preview===P.effect[4]),true)
await p.touchscreen.tap(pos.x,pos.y);assert.equal(await p.evaluate(()=>path.at(-1)),4);await p.tap('#undo');assert.deepEqual(await get(),init)
await p.setViewportSize({width:1280,height:800});await p.waitForTimeout(300)
let all=await p.evaluate(()=>maps.map((_,j)=>{
 let q=puzzle(j),m=q.solve(q.initial),a=q.initial,sol=[];
 q.effect.forEach((e,i)=>{if(m>>i&1){sol.push(i);a^=e}});
 if(a)throw Error('incorrect solve');
 for(let t=0;t<100;t++){let v=q.initial,seed=(t+1)*43;for(let i=0;i<12;i++){seed=seed*16807%2147483647;v^=q.effect[seed%q.cell.length]}let s=q.solve(v);q.effect.forEach((e,i)=>{if(s>>i&1)v^=e});if(v)throw Error('hint')}
 return sol
}));console.log('solutions',JSON.stringify(all));
for(let [j,sol] of all.entries()){
 assert.equal((await get())[0],j);
 if(j===4){await p.waitForTimeout(500);await p.screenshot({path:'game.png'})}
 if(j===5){await p.setViewportSize({width:390,height:844});await p.waitForTimeout(500);await p.screenshot({path:'touch.png'})}
 for(let [k,i] of sol.entries()){
 let [x,y]=await p.evaluate(i=>{let a=tiles[i].g.position.clone();a.y+=.16;a.project(camera);let r=renderer.domElement.getBoundingClientRect();return [r.left+(1+a.x)*r.width/2,r.top+(1-a.y)*r.height/2]},i);
 if(j===5)await p.touchscreen.tap(x,y);else await p.mouse.click(x,y);
 assert.equal(await p.evaluate(()=>path.at(-1)),i);
 if(j===0&&k===0){let s=await get();await p.reload();assert.deepEqual(await get(),s);await p.click('#hint');assert.deepEqual(await get(),s);let hint=await p.evaluate(()=>hinted);await p.mouse.move(100,130);assert.equal(await p.evaluate(()=>hinted),hint)}
 }
 assert.deepEqual(await get(),[j,0,sol.length]);console.log('PASS',j+1,sol.length);
 if(j!==5)await p.click('#next')
}
assert.deepEqual(errs,[]);console.log('PASS 600 reachable states, keyboard, undo, reload, pointer, touch and all levels')
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1})
