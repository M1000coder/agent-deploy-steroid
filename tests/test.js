
const fs=require('fs'),path=require('path'),assert=require('assert');
const html=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
const m=html.match(/<script id="engine">([\s\S]*?)<\/script>/);
assert(m,'engine script found');
const mod={exports:{}}; new Function('module','exports',m[1])(mod,mod.exports);
const E=mod.exports; let n=0; const t=(name,fn)=>{fn();n++;console.log('ok -',name)};
assert(!/<script[^>]+src=/i.test(html),'no external scripts / CDN');
assert(/localStorage/.test(html),'uses localStorage');
assert(/viewport/.test(html),'mobile viewport');
assert(/aria-live/.test(html),'a11y live region');

const cfg={name:'Support Agent',model:'provider/model',region:'eu-west',requestsPerDay:1000,tokensIn:1000,tokensOut:500,priceInPerM:2,priceOutPerM:10,infraMonthly:50,budgetCap:1000,maxOutputTokens:1024,timeoutMs:30000};
t('checklist has critical items in 5 categories',()=>{assert(E.CHECKLIST.some(i=>i.critical));assert.strictEqual(new Set(E.CHECKLIST.map(i=>i.category)).size,5)});
t('cost math per request and monthly',()=>{const c=E.estimateCost(cfg);assert(Math.abs(c.perRequest-0.007)<1e-9);assert(Math.abs(c.monthly-(0.007*1000*30+50))<1e-6);assert.strictEqual(c.tokensPerMonth,1000*1500*30)});
t('sensitivity increases cost',()=>{const c=E.estimateCost(cfg);assert(c.sensitivity.trafficPlus50>c.monthly);assert(c.sensitivity.bothPlus50>c.sensitivity.trafficPlus50)});
t('zero traffic costs infra only',()=>{assert.strictEqual(E.estimateCost({...cfg,requestsPerDay:0}).monthly,50)});
t('validation errors and warnings',()=>{const v=E.validateConfig({...cfg,name:'',model:'',requestsPerDay:0});assert(v.errors.length>=3);
 const w=E.validateConfig({...cfg,priceInPerM:0,priceOutPerM:0,region:''});assert(w.warnings.length>=2)});
t('readiness 0 and 100',()=>{assert.strictEqual(E.evaluateReadiness([]).score,0);
 const all=E.CHECKLIST.map(i=>i.id);const r=E.evaluateReadiness(all);assert.strictEqual(r.score,100);assert.strictEqual(r.grade,'Production ready');assert.strictEqual(r.blockers.length,0)});
t('critical blocker prevents ready grade',()=>{const allButBudget=E.CHECKLIST.map(i=>i.id).filter(id=>id!=='budget');const r=E.evaluateReadiness(allButBudget);assert(r.blockers.some(b=>b.id==='budget'));assert.strictEqual(r.grade,'Not ready')});
t('category scores computed',()=>{const r=E.evaluateReadiness(['secrets','auth','ratelimit','inputval']);assert.strictEqual(r.categories.Security.got,r.categories.Security.total)});
t('env template has placeholders, no real secret',()=>{const env=E.generateEnv(cfg);assert(env.includes('SUPPORT_AGENT_MODEL=provider/model'));assert(env.includes('replace-with-secret'));assert(!/sk-[A-Za-z0-9]/.test(env))});
t('plan includes cost, blockers, checklist',()=>{const p=E.deploymentPlan(cfg,['secrets']);assert(/Deployment plan/.test(p));assert(/Blockers/.test(p));assert(/- \[x\]/.test(p))});
t('plan with all done has no blockers',()=>{const p=E.deploymentPlan(cfg,E.CHECKLIST.map(i=>i.id));assert(/None\. Critical/.test(p))});

console.log('\nPASS '+n+' tests');
