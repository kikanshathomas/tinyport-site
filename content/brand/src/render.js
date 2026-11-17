// Renders the Tiny Port brand assets in index.html to ../<name>.png (Playwright Chromium).
const {chromium}=require('playwright');const path=require('path');
(async()=>{const out=path.resolve(__dirname,'..');const b=await chromium.launch();const p=await b.newPage();
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+__dirname+'/index.html');
for(const n of await p.evaluate(()=>window.ASSETS)){await p.evaluate(k=>window.draw(k),n);await p.waitForTimeout(150);
 await p.locator('#c').screenshot({path:out+'/'+n+'.png',omitBackground:n==='icon-foreground'});console.log(n);}
if(errs.length)console.log('ERR',errs.join('\n'));await b.close();})();
