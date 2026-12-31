const test=require("node:test");const assert=require("node:assert/strict");const fs=require("node:fs");const path=require("node:path");
const names=["garlic","spring-bulbs","tomato-ripening","dig-dahlias","cover-crops","prune-hydrangeas","soil-temperature-ready","harden-off-seedlings"];
for(const slug of names){test("million impressions garden SEO contract: "+slug,()=>{
 const src=fs.readFileSync(path.join(__dirname,"..","public/national-tools/planting",slug,"index.html"),"utf8");
 // The written title must fit 60 characters. A tool whose written title leaves no room still names its maker
 // after it, as every tool in the chrisizworski.com Tools feed does (owner decision, 2026-12-30).
 const published=(src.match(/<title>([^<]*)<\/title>/)||[])[1];assert.ok(published);assert.match(published,/Chris Izworski/,slug+": title names its maker");
 const title=published.replace(/ \| Chris Izworski$/,"");assert.ok(title.length<=60,slug+": title "+title.length);
 const desc=(src.match(/<meta name="description" content="([^"]*)"/)||[])[1];assert.ok(desc);assert.ok(desc.length<=158,slug+": description "+desc.length);
 const canonical=(src.match(/<link rel="canonical" href="([^"]+)"/)||[])[1];
 assert.equal(canonical,"https://chrisizworski.com/national-tools/planting/"+slug+"/");
 assert.match(src,/<meta name="robots" content="index,follow/);
 const raw=(src.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)||[])[1];assert.ok(raw);
 const schema=JSON.parse(raw),graph=schema["@graph"];assert.ok(Array.isArray(graph),slug+" graph");
 const person=graph.find(o=>o["@id"]==="https://chrisizworski.com/#person");
 assert.equal(person?.["@type"],"Person");assert.equal(person?.name,"Chris Izworski");
 const website=graph.find(o=>o["@id"]==="https://chrisizworski.com/#website");
 assert.equal(website?.publisher?.["@id"],person["@id"]);
 const app=graph.find(o=>o["@type"]==="SoftwareApplication");
 assert.equal(app?.url,canonical);assert.equal(app?.author?.["@id"],person["@id"]);
 assert.equal(app?.creator?.["@id"],person["@id"]);
 assert.match(src,/(Built by|Chris Izworski)/);
 assert.match(src,/height:44px/);
});}
