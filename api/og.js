// The title a page gives itself, for a link just pasted. It reads only the first part of public web pages and hands back nothing but that title.
const http=require('http'),https=require('https'),dns=require('dns'),net=require('net');
const MAX=600*1024,WAIT=6000,HOPS=4;
const list=new net.BlockList();
for(const[a,n]of[['0.0.0.0',8],['10.0.0.0',8],['100.64.0.0',10],['127.0.0.0',8],['169.254.0.0',16],['172.16.0.0',12],['192.0.0.0',24],['192.0.2.0',24],['192.168.0.0',16],['198.18.0.0',15],['198.51.100.0',24],['203.0.113.0',24],['224.0.0.0',4],['240.0.0.0',4]])list.addSubnet(a,n,'ipv4');
// Of the newer addresses only the public range is allowed, and none that carries an old address inside.
const pub6=new net.BlockList();pub6.addSubnet('2000::',3,'ipv6');const odd6=new net.BlockList();for(const[a,n]of[['2001::',23],['2001:db8::',32],['2002::',16]])odd6.addSubnet(a,n,'ipv6');
const open=(ip,v=net.isIP(ip))=>v===4?!list.check(ip,'ipv4'):v===6&&pub6.check(ip,'ipv6')&&!odd6.check(ip,'ipv6');
// The address is judged at the very moment of connecting, so a name cannot point elsewhere in between.
const lookup=(host,o,cb)=>dns.lookup(host,{all:true},(e,l)=>{if(e)return cb(e);const ok=l.filter(x=>open(x.address));if(!ok.length||ok.length!==l.length)return cb(new Error('closed'));o.all?cb(null,ok):cb(null,ok[0].address,ok[0].family)});
const good=t=>{const u=new URL(t);if(!/^https?:$/.test(u.protocol)||u.username||u.password||u.port&&!/^(80|443)$/.test(u.port))throw new Error('closed');const h=u.hostname.replace(/^\[|\]$/g,'');if(net.isIP(h)&&!open(h))throw new Error('closed');return u};
const get=(t,end,hops=HOPS)=>new Promise((ok,no)=>{
 const u=good(t),q=(u.protocol==='https:'?https:http).get(u,{lookup,headers:{'user-agent':'Mozilla/5.0 (compatible; moolsujebi-link-title/1.0)',accept:'text/html,application/xhtml+xml','accept-language':'ko,en;q=0.7','accept-encoding':'identity'}},r=>{
  const to=r.headers.location;if(r.statusCode>=300&&r.statusCode<400&&to){r.destroy();if(!hops)return no(new Error('far'));let n;try{n=new URL(to,u).href}catch(e){return no(e)}return get(n,end,hops-1).then(ok,no)}
  const type=r.headers['content-type']||'';if(r.statusCode!==200||!/html/i.test(type)){r.destroy();return no(new Error('none'))}
  const l=[];let n=0;const done=()=>ok({type,body:Buffer.concat(l),url:u});r.on('data',d=>{l.push(d);n+=d.length;if(n>MAX){done();r.destroy()}});r.on('end',done);r.on('error',no)});
 q.setTimeout(Math.max(1,end-Date.now()),()=>q.destroy(new Error('slow')));q.on('error',no)});
const NAMES={amp:'&',lt:'<',gt:'>',quot:'"',apos:"'",nbsp:' ',middot:'·',hellip:'…',ndash:'–',mdash:'—',lsquo:'‘',rsquo:'’',ldquo:'“',rdquo:'”'};
const plain=t=>t.replace(/&(?:#x([\da-f]+)|#(\d+)|(\w+));/gi,(m,h,d,n)=>{if(n)return NAMES[n.toLowerCase()]??m;const c=h?parseInt(h,16):+d;return c>31&&c<=0x10ffff&&!(c>=0xd800&&c<0xe000)?String.fromCodePoint(c):' '}).replace(/\s+/g,' ').trim();
const text=({type,body})=>{const head=body.subarray(0,4096).toString('latin1'),c=(type.match(/charset=["']?([\w-]+)/i)||head.match(/<meta[^>]+charset=["']?([\w-]+)/i)||[])[1]||'utf-8';try{return new TextDecoder(c).decode(body)}catch{return body.toString('utf8')}};
// A name that says only which site it is, or that one must log in, helps nobody.
const EMPTY=/^(instagram|facebook|login|log in|로그인|access denied|just a moment.*|attention required.*|\d{3}\b.*|error|에러|오류)$/i;
const title=html=>{
 const metas={};for(const m of html.match(/<meta\b(?:"[^"]*"|'[^']*'|[^>"'])*>/gi)||[]){const at={};for(const a of m.matchAll(/([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+))/g))at[a[1].toLowerCase()]=a[2]??a[3]??a[4];const k=(at.property||at.name||'').toLowerCase();if(k&&at.content&&!metas[k])metas[k]=at.content}
 for(const t of[metas['og:title'],metas['twitter:title'],(html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i)||[])[1]]){const s=plain(t||'');if(s&&!EMPTY.test(s))return[...s].slice(0,120).join('')}return''
};
module.exports=async(req,res)=>{
 res.setHeader('Cache-Control','no-store');const from=req.headers['sec-fetch-site'];
 if(req.method!=='POST'||from&&from!=='same-origin')return res.status(405).json({title:''});
 let t='';try{const b=typeof req.body==='string'?JSON.parse(req.body):req.body;t=String(b?.url||'')}catch{}
 if(!t||t.length>2000)return res.status(400).json({title:''});
 const end=Date.now()+WAIT;let stop;
 try{const page=await Promise.race([get(t,end),new Promise((_,no)=>stop=setTimeout(()=>no(new Error('slow')),WAIT))]);res.status(200).json({title:title(text(page))})}catch{res.status(200).json({title:''})}finally{clearTimeout(stop)}
};
Object.assign(module.exports,{title,text,open,good});
