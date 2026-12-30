{
const $=i=>document.getElementById(i),main=$('main'),root=document.documentElement,cfg=window.HUB||{};
const T={
skip:['Beint í efni','Skip to content'],area:['Félagasvæði','Members’ area'],
ai:['Claude, gervigreind frá Anthropic, skrifar fréttirnar hér og skjölin, nema annað sé tekið fram. Claude getur gert mistök. Fólk tekur allar ákvarðanir.','Claude, an AI assistant made by Anthropic, writes the news here and the documents, unless stated otherwise. Claude can make mistakes. People make every decision.'],
priv:['Þetta svæði er aðeins fyrir þau sem taka þátt í verkefninu. Ekki deila því sem hér stendur nema hópurinn sé sammála um það.','This area is only for people taking part in the project. Please don’t share what is written here unless the group agrees.'],
login:['Innskráning','Log in'],loginp:['Fréttir, skjöl og umræður um verkefnið.','News, documents and discussion about the project.'],email:['Netfang','Email'],pw:['Lykilorð','Password'],
forgot:['Gleymt lykilorð? Biddu Finna um nýjan hlekk.','Forgot your password? Ask Finni for a new link.'],bad:['Netfang eða lykilorð er ekki rétt.','The email or password isn’t right.'],
open:['Skoða sýnishornið','Open the preview'],prev:['Sýnishorn: innskráningin er ekki tengd og athugasemdir vistast aðeins í þessum vafra.','Preview: the login isn’t connected yet, and comments stay in this browser only.'],
wel:['Velkomin í hópinn','Welcome'],welp:['Veldu lykilorð til að ljúka skráningunni. Það þarf að vera að minnsta kosti 10 stafir.','Choose a password to finish. It needs at least 10 characters.'],cont:['Halda áfram','Continue'],save:['Vista lykilorð','Save password'],
plq:['Fékkstu hlekk til að velja lykilorð?','Were you sent a link to choose a password?'],plp:['Ef hlekkurinn opnar bara þessa síðu skaltu afrita hann allan og líma hann hér.','If the link only opens this page, copy the whole link and paste it here.'],pll:['Hlekkurinn','The link'],badl:['Þetta er ekki allur hlekkurinn. Afritaðu hann aftur í heild.','That isn’t the whole link. Please copy all of it again.'],
dead:['Hlekkurinn er útrunninn eða þegar notaður. Biddu Finna um nýjan.','This link has expired or was already used. Ask Finni for a new one.'],nomem:['Þessi aðgangur er ekki skráður í hópinn.','This login isn’t a member of the group.'],
out:['Skrá út','Log out'],news:['Fréttir','News'],docs:['Skjöl','Documents'],talk:['Umræður','Discussion'],people:['Bjóða','Invite'],board:['Stjórnarspjall','Board chat'],
boardp:['Aðeins stjórnin sér þetta spjall. Claude les það líka. Skrifaðu „Claude“ í skilaboðin þegar þú vilt fá svar, það kemur yfirleitt innan mínútu.','Only the board can see this chat. Claude reads it too. Write “Claude” in your message when you want an answer, which usually comes within a minute.'],
boardn:['Ekki setja kennitölur, bankaupplýsingar eða lykilorð hingað. Claude getur gert mistök og sendir ekkert út fyrir hópinn án samþykkis.','Please don’t put ID numbers, bank details or passwords here. Claude can make mistakes and sends nothing outside the group without approval.'],
rules:['Hvernig spjallið virkar','How the chat works'],
rulesl:[['Claude aðstoðar við verkefnið: svarar spurningum, tekur saman efni, skrifar drög og rýnir það sem við erum að gera. Allir í stjórninni geta falið Claude verkefni, til dæmis rannsóknarvinnu.','Skrifaðu „Claude“ til að fá svar strax. Rannsóknir og stærri verkefni tekur Claude fyrir á klukkutíma fresti frá 9 til 22 og skrifar niðurstöðurnar hér.','Ekkert er sent, birt, greitt eða breytt án samþykkis Finna. Stjórnin tekur ákvarðanirnar.','Claude talar hér aðeins um verkefnið. Claude vinnur líka með Finna utan spjallsins og segir aldrei frá neinu um Finna sem þar kemur fram. Sama gildir um alla aðra í hópnum.','Claude ber ekki skilaboð á milli fólks og tekur ekki afstöðu með einum gegn öðrum.','Claude getur gert mistök. Fagfólk þarf að staðfesta lögfræðileg og dýralæknisfræðileg atriði.'],['Claude helps with the project: answers questions, sums things up, writes drafts and reviews what we are doing. Anyone on the board can give Claude tasks, such as research.','Write “Claude” for an answer right away. Research and bigger tasks are taken up once an hour between 9 and 22, and the findings are written here.','Nothing is sent, published, paid or changed without Finni’s approval. The board makes the decisions.','Claude only talks about the project here. Claude also works with Finni outside this chat and never passes on anything about Finni from there. The same goes for everyone else in the group.','Claude doesn’t carry messages between people or take sides.','Claude can make mistakes. Qualified people need to confirm legal and veterinary matters.']],
inchat:['Í spjallinu:','In the chat:'],typing:['Claude er að skrifa…','Claude is writing…'],nochat:['Engin skilaboð enn.','No messages yet.'],msg:['Skilaboð','Message'],mems:['Aðgangur að stjórnarspjalli','Access to the board chat'],memsp:['Merktu við þau sem eru í stjórninni. Þau sjá þá allt spjallið, líka eldri skilaboð.','Tick the people who are on the board. They then see the whole chat, older messages included.'],
newsp:['Það sem gerist í verkefninu, það nýjasta efst.','What happens in the project, newest first.'],docsp:['Hægt er að skrifa athugasemd undir hverju skjali.','You can comment under each document.'],talkp:['Opnar spurningar sem hópurinn þarf að svara saman. Allir geta svarað og bætt við nýju efni.','Open questions the group needs to settle together. Everyone can answer and add a topic.'],
all:['Allt','All'],nw:['Nýtt','New'],read:['Nánar','Read more'],left:['dagar eftir','days left'],left1:['dagur eftir','day left'],goal:['Söfnunin stendur til 13. febrúar. Markmiðið er 15.000 evrur.','The campaign runs until 13 February. The goal is €15,000.'],over:['Söfnuninni lauk 13. febrúar 2027.','The campaign closed on 13 February 2027.'],see:['Opna söfnunina','Open the campaign'],
latest:['Nýjustu athugasemdir','Latest comments'],openq:['Þarf að svara','Needs an answer'],
c0:['Skrifa athugasemd','Write a comment'],c1:['1 athugasemd','1 comment'],cn:['athugasemdir','comments'],none:['Engar athugasemdir enn.','No comments yet.'],yours:['Þín skoðun','Your view'],send:['Senda','Send'],edit:['Breyta','Edit'],del:['Eyða','Delete'],sure:['Eyða endanlega?','Delete for good?'],cancel:['Hætta við','Cancel'],edited:['breytt','edited'],fail:['Þetta tókst ekki. Reyndu aftur.','That didn’t work. Please try again.'],
nt:['Bæta við efni','Add a topic'],kind:['Tegund','Type'],title:['Fyrirsögn','Title'],more:['Nánari lýsing','More detail'],
Question:['Spurning','Question'],Idea:['Hugmynd','Idea'],Concern:['Áhyggjuefni','Concern'],settled:['Afgreitt','Settled'],
back:['Til baka','Back'],draft:['Drög','Draft'],final:['Fullbúið','Finished'],en:['Á ensku','In English'],is:['Á íslensku','In Icelandic'],gone:['Þetta fannst ekki.','That wasn’t found.'],load:['Sæki…','Loading…'],
Campaign:['Söfnunin','Campaign'],'Social media':['Samfélagsmiðlar','Social media'],Press:['Fjölmiðlar','Press'],Association:['Félagið','Association'],Sanctuary:['Griðastaðurinn','Sanctuary'],Website:['Vefurinn','Website'],Authorities:['Stjórnvöld','Authorities'],
invp:['Þú færð hlekk og sendir hann. Hann gildir einu sinni, í 14 daga, og viðkomandi velur lykilorð.','You get a link to send yourself. It works once, for 14 days, and the person picks a password.'],name:['Nafn','Name'],plang:['Tungumál','Language'],mk:['Búa til hlekk','Make the link'],copy:['Afrita hlekk','Copy the link'],copied:['Afritað','Copied'],inprev:['Þetta virkar þegar innskráningin er tengd.','This works once the login is connected.']};
let L='is',me=null,D=null,seen='',filt='',openC=new Set,sb=null;
try{L=localStorage.getItem('lang')=='en'?'en':'is'}catch{}
const t=k=>T[k]?T[k][L=='is'?0:1]:k,esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),X=(o,b='')=>esc(L=='is'?o[b?'bis':'is']||o[b?'ben':'en']:o[b?'ben':'en']||o[b?'bis':'is']);
const M=[['janúar','febrúar','mars','apríl','maí','júní','júlí','ágúst','september','október','nóvember','desember'],['January','February','March','April','May','June','July','August','September','October','November','December']];
// Iceland is on UTC all year
const day=a=>{const d=new Date(a.length>10?a:a+'T00:00Z');return L=='is'?`${d.getUTCDate()}. ${M[0][d.getUTCMonth()]} ${d.getUTCFullYear()}`:`${d.getUTCDate()} ${M[1][d.getUTCMonth()]} ${d.getUTCFullYear()}`},tm=a=>a.length>10?new Date(a).toISOString().slice(11,16):'';
const url=u=>/^(https:\/\/|#[a-z0-9-]+$)/.test(u||'')?esc(u):'';

// ---------- where the data comes from ----------
const mapRow=r=>({...r,is:r.title_is,en:r.title_en,ben:r.body_en,bis:r.body_is});
const live={
 async start(){sb=supabase.createClient(cfg.url,cfg.key);const{data}=await sb.auth.getSession();if(data.session)await this.who()},
 async who(){const{data:u}=await sb.auth.getUser();if(!u.user)return;const{data}=await sb.from('members').select('id,name,is_admin,on_board').eq('id',u.user.id).maybeSingle();if(!data){await sb.auth.signOut();throw 'nomem'}me=data},
 async login(email,password){const{error}=await sb.auth.signInWithPassword({email,password});if(error)throw 'bad';await this.who()},
 async logout(){await sb.auth.signOut()},
 async all(){const q=await Promise.all([sb.from('news').select('*').order('at',{ascending:false}).limit(300),sb.from('documents').select('id,title_en,title_is,body_en,body_is,lang,state,at').order('sort'),sb.from('topics').select('*').order('created_at'),sb.from('comments').select('*').order('created_at'),sb.from('members').select('id,name,on_board').order('created_at'),me.on_board?this.chat():[]]);
  const h=q.pop(),e=q.find(r=>r.error);if(e)throw 'fail';const[n,d,p,c,m]=q.map(r=>r.data);return{chat:h,members:m,news:n.map(r=>({...mapRow(r),at:r.has_time?r.at:r.at.slice(0,10)})),docs:d.map(mapRow),topics:p.map(mapRow),comments:c,names:Object.fromEntries(m.map(x=>[x.id,x.name]))}},
 async chat(){const{data,error}=await sb.from('chat').select('*').order('created_at',{ascending:false}).limit(300);if(error)throw 'fail';return data.reverse()},
 async ask(){try{await sb.functions.invoke('claude',{body:{}})}catch{}},
 async board(id,on){const{data,error}=await sb.from('members').update({on_board:on}).eq('id',id).select('id');if(error||!data.length)throw 'fail'},
 async html(id){const{data,error}=await sb.from('documents').select('html').eq('id',id).single();if(error)throw 'fail';return data.html},
 async put(table,row){const{error}=await sb.from(table).insert(row);if(error)throw 'fail'},
 async edit(id,body){const{error}=await sb.from('comments').update({body}).eq('id',id);if(error)throw 'fail'},
 async del(id,table='comments'){const{error}=await sb.from(table).delete().eq('id',id);if(error)throw 'fail'},
 async invite(b){const{data,error}=await sb.functions.invoke('invite',{body:b});if(error||!data?.link)throw 'fail';return data.link}};
const demo={d:null,
 keep(){try{localStorage.setItem('hub-demo',JSON.stringify({c:this.d.comments,t:this.d.topics.filter(x=>x.author)}))}catch{}},
 async start(){},async login(){me={id:'me',name:'Finni',is_admin:true,on_board:true}},async logout(){},
 async all(){if(!this.d){this.d=await(await fetch('data.json')).json();let s={};try{s=JSON.parse(localStorage.getItem('hub-demo'))||{}}catch{}this.d.comments=s.c||[];this.d.topics.push(...(s.t||[]));this.d.names={me:'Finni'};this.d.members=[me];this.d.chat=[]}return this.d},
 async html(id){return this.d.docs.find(d=>d.id==id).html},
 async put(table,row){const r={id:'x'+Date.now(),created_at:new Date().toISOString(),author:'me',...row};this.d[table].push(table=='topics'?{...mapRow(r),state:'open'}:r);this.keep()},
 async chat(){return this.d.chat},async board(){},async ask(){},
 async edit(id,body){Object.assign(this.d.comments.find(c=>c.id==id),{body,edited_at:new Date().toISOString()});this.keep()},
 async del(id,k='comments'){this.d[k]=this.d[k].filter(c=>c.id!=id);this.keep()},
 async invite(){throw 'inprev'}};
const S=cfg.preview?demo:live;

// ---------- pieces ----------
const cs=id=>D.comments.filter(c=>c.on_id==id),cl=n=>n==0?t('c0'):n==1?t('c1'):n+' '+t('cn');
const comments=id=>`<section class="cm" aria-label="${t('talk')}">${cs(id).map(c=>`<div class="c" data-c="${esc(c.id)}"><p class="meta">${esc(D.names[c.author]||'–')}, ${day(c.created_at)} ${tm(c.created_at)}${c.edited_at?` (${t('edited')})`:''}</p><p>${esc(c.body)}</p>${c.author==me.id?`<button class="lnk" data-edit="${esc(c.id)}">${t('edit')}</button><button class="lnk" data-del="${esc(c.id)}">${t('del')}</button>`:''}</div>`).join('')||`<p class="none">${t('none')}</p>`}<form data-on="${id}"><label for="f-${id}">${t('yours')}</label><textarea id="f-${id}" maxlength="5000" required></textarea><button class="btn">${t('send')}</button></form></section>`;
const target=id=>id.startsWith('n-')?D.news.find(x=>x.id==id):id.startsWith('d-')?D.docs.find(x=>x.id==id):D.topics.find(x=>x.id==id);
const item=(n,solo)=>{const lk=url(n.link),o=solo||openC.has(n.id);return`<article id="a-${n.id}"><p class="meta">${seen&&n.created_at>seen?`<span class="new">${t('nw')}</span>`:''}${t(n.area)}${tm(n.at)?', '+tm(n.at):''}</p><h3>${X(n)}</h3><p>${X(n,'b')}</p><div class="acts">${lk?`<a href="${lk}"${lk[0]=='#'?'':' target="_blank" rel="noopener"'}>${t('read')}</a>`:''}${solo?'':`<button data-open="${n.id}" aria-expanded="${o}">${cl(cs(n.id).length)}</button>`}</div>${o?comments(n.id):''}</article>`};
const side=()=>{const left=Math.ceil((Date.UTC(2027,1,14)-Date.now())/864e5),last=[...D.comments].sort((a,b)=>b.created_at.localeCompare(a.created_at)).slice(0,4),q=D.topics.filter(x=>x.state=='open'&&!cs(x.id).length).slice(0,4);
 return`<aside><div class="camp">${left>0?`<p><b>${left}</b>${t(left==1?'left1':'left')}</p><p>${t('goal')}</p>`:`<p>${t('over')}</p>`}<p><a href="https://www.karolinafund.com/project/view/6876" target="_blank" rel="noopener">${t('see')}</a></p></div><div class="more">${last.length?`<h2>${t('latest')}</h2><ul>${last.map(c=>{const g=target(c.on_id);return g?`<li><a href="#${c.on_id}">${esc(c.body.slice(0,90))}<small>${esc(D.names[c.author]||'–')}: ${X(g)}</small></a></li>`:''}).join('')}</ul>`:''}${q.length?`<h2>${t('openq')}</h2><ul>${q.map(x=>`<li><a href="#${esc(x.id)}">${X(x)}</a></li>`).join('')}</ul>`:''}</div></aside>`};
const memRows=()=>`${D.members.map(m=>`<li><label class="tick"><input type="checkbox" data-b="${esc(m.id)}"${m.on_board?' checked':''}>${esc(m.name)}</label></li>`).join('')}`;
const V={
news(){const areas=[...new Set(D.news.map(n=>n.area))],rows=D.news.filter(n=>!filt||n.area==filt).sort((a,b)=>b.at.slice(0,10).localeCompare(a.at.slice(0,10))||b.at.length-a.at.length||b.at.localeCompare(a.at));let d='';
 return`<div class="wrap"><div class="head"><h1>${t('news')}</h1><p>${t('newsp')}</p></div><div class="grid"><div><div class="chips" role="group">${['',...areas].map(a=>`<button data-f="${a}" aria-pressed="${a==filt}">${t(a||'all')}</button>`).join('')}</div>${rows.map(n=>{const k=day(n.at),h=k!=d?`<h2 class="day">${k}</h2>`:'';d=k;return h+item(n)}).join('')}</div>${side()}</div></div>`},
docs(){return`<div class="wrap"><div class="head"><h1>${t('docs')}</h1><p>${t('docsp')}</p></div><ul class="list">${[...D.docs].sort((a,b)=>(b.lang==L)-(a.lang==L)).map(d=>`<li><a class="row" href="#${d.id}"><div><h3>${X(d)}</h3><p>${X(d,'b')}</p><p>${t(d.lang)}, ${t(d.state).toLowerCase()}, ${day(d.at)}</p></div><span>${cs(d.id).length?cl(cs(d.id).length):''}</span></a></li>`).join('')}</ul></div>`},
talk(){return`<div class="wrap"><div class="head"><h1>${t('talk')}</h1><p>${t('talkp')}</p></div><div class="add" id="add"><button class="btn" id="nt">${t('nt')}</button></div><ul class="list">${[...D.topics].sort((a,b)=>(a.state!='open')-(b.state!='open')).map(x=>`<li><a class="row" href="#${esc(x.id)}"><div><p class="meta">${t(x.kind)}${x.author?', '+esc(D.names[x.author]||'–'):''}${x.state=='open'?'':', '+t('settled').toLowerCase()}</p><h3>${X(x)}</h3><p>${X(x,'b')}</p></div><span>${cl(cs(x.id).length)}</span></a></li>`).join('')}</ul></div>`},
invite(){return`<div class="wrap doc"><h1>${t('people')}</h1><p>${t('invp')}</p><form id="inv"><label for="i-n">${t('name')}</label><input id="i-n" required maxlength="80"><label for="i-e">${t('email')}</label><input id="i-e" type="email" required><label for="i-l">${t('plang')}</label><select id="i-l"><option value="is">Íslenska</option><option value="en">English</option></select><button class="btn" style="margin-top:20px">${t('mk')}</button></form><div id="res" aria-live="polite" style="margin-top:20px"></div><h2 style="margin-top:44px">${t('mems')}</h2><p style="margin-top:8px">${t('memsp')}</p><ul id="mems" class="list" style="margin-top:14px">${memRows()}</ul></div>`}};
V.board=()=>`<div class="wrap doc"><h1>${t('board')}</h1><p>${t('boardp')}</p><p class="meta" style="margin-top:12px">${t('inchat')} ${[...D.members.filter(m=>m.on_board).map(m=>esc(m.name)),'Claude'].join(', ')}</p><details style="margin:12px 0"><summary>${t('rules')}</summary><ul style="margin:10px 0 0;padding-left:20px">${t('rulesl').map(x=>`<li style="margin-top:6px">${x}</li>`).join('')}</ul></details><div id="log" class="log" role="log" aria-label="${t('board')}" tabindex="0">${chatLog()}</div><p id="typing" class="meta" role="status" style="min-height:24px">${asking?t('typing'):''}</p><form id="ch"><label for="m">${t('msg')}</label><textarea id="m" maxlength="5000" required></textarea><button class="btn" style="margin-top:10px">${t('send')}</button></form><p class="meta" style="margin-top:18px">${t('boardn')}</p></div>`;
const chatLog=()=>{let d='';return D.chat.map(c=>{const k=day(c.created_at),h=k!=d?`<p class="dd">${k}</p>`:'';d=k;return h+`<div class="m${c.author==me.id?' me':c.by_claude?' ai':''}"><p class="meta">${c.by_claude?'Claude':esc(D.names[c.author]||'–')} ${tm(c.created_at)}</p><p>${esc(c.body)}</p>${c.author==me.id?`<button class="lnk" data-del="${esc(c.id)}" data-in="chat">${t('del')}</button>`:''}</div>`}).join('')||`<p class="none">${t('nochat')}</p>`};
const down=()=>{const l=$('log');if(l)l.scrollTop=l.scrollHeight},onChat=()=>location.hash=='#board'&&me?.on_board&&D&&$('log');
const unread=()=>{let s='';try{s=localStorage.getItem('chat')||''}catch{}return D?.chat?.filter(c=>c.author!=me.id&&c.created_at>s).length||0},readAll=()=>{const c=D.chat[D.chat.length-1];if(c)try{localStorage.setItem('chat',c.created_at)}catch{}};
// new messages: ask every 8 seconds while the page is open and visible
let asking=0;const ask=async()=>{asking=1;const p=()=>{const e=$('typing');if(e)e.textContent=asking?t('typing'):''};p();await S.ask();asking=0;p();poll()};
let busy=0;const poll=async()=>{if(busy||document.hidden||!me?.on_board||!D||!onChat())return;busy=1;try{const n=await S.chat();if(onChat()&&n.map(c=>c.id).join()!=D.chat.map(c=>c.id).join()){const l=$('log'),end=l.scrollHeight-l.scrollTop-l.clientHeight<80;D.chat=n;l.innerHTML=chatLog();if(end)down();readAll()}}catch{}busy=0};
setInterval(poll,8000);
async function one(id){const g=target(id),tab=id[0]=='n'?'news':id[0]=='d'?'docs':'talk';if(!g)return`<div class="wrap"><p>${t('gone')}</p></div>`;
 const back=`<a class="back" href="#${tab}">${t('back')}</a>`;
 if(tab=='news')return`<div class="wrap doc">${back}${item(g,1)}</div>`;
 if(tab=='talk')return`<div class="wrap doc">${back}<p class="meta">${t(g.kind)}</p><h1>${X(g)}</h1><p style="white-space:pre-wrap">${X(g,'b')}</p><div style="height:20px"></div>${comments(id)}</div>`;
 return`<div class="wrap doc">${back}<h1>${X(g)}</h1><p class="meta">${t(g.lang)}, ${t(g.state).toLowerCase()}, ${day(g.at)}</p><div class="body" lang="${g.lang}">${await S.html(id)}</div>${comments(id)}</div>`}
const fail=(form,k)=>{let e=form.querySelector('.err');if(!e){e=document.createElement('p');e.className='err';e.setAttribute('role','alert');form.append(e)}e.textContent=t(T[k]?k:'fail')};

// ---------- drawing ----------
let inv=null;
// a one-time link: read when the page opens, when only the part after # changes, or when pasted
const readInv=x=>{try{x=decodeURIComponent(x)}catch{}const m=/invite=([0-9a-z]+)/i.exec(x);if(!m)return false;inv={token:m[1]};const l=/[&;]l=(is|en)/.exec(x);if(l){L=l[1];try{localStorage.setItem('lang',L)}catch{}}return true};
const pic='<img src="sanctuary.webp" alt="">';
const loginView=()=>`<div class="login">${pic}<div><h1>${t('login')}</h1><p>${t('loginp')}</p>${cfg.preview?`<form id="lg"><button class="btn">${t('open')}</button></form>`:`<form id="lg"><label for="e">${t('email')}</label><input id="e" type="email" autocomplete="username" required><label for="p">${t('pw')}</label><input id="p" type="password" autocomplete="current-password" required><button class="btn">${t('login')}</button></form><p>${t('forgot')}</p><details style="margin-top:20px"><summary>${t('plq')}</summary><p style="margin-top:10px">${t('plp')}</p><form id="pl"><label for="pk">${t('pll')}</label><input id="pk" autocomplete="off" autocapitalize="none" spellcheck="false" required><button class="btn">${t('cont')}</button></form></details>`}</div></div>`;
const invView=()=>`<div class="login">${pic}<div><h1>${t('wel')}</h1><p>${t('welp')}</p><form id="iv"><input type="text" autocomplete="username" hidden><label for="np">${t('pw')}</label><input id="np" type="password" autocomplete="new-password" minlength="10" required><button class="btn">${t('save')}</button></form></div></div>`;
let turn=0;
async function draw(focus){const n=++turn;root.lang=L;document.title='Bjarnavé: '+t('area').toLowerCase();document.querySelectorAll('[data-t]').forEach(e=>e.textContent=t(e.dataset.t));document.querySelectorAll('[data-l]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l==L));
 $('note').hidden=!cfg.preview;$('note').textContent=t('prev');$('nav').hidden=$('who').hidden=!me;
 if(!me||inv){main.innerHTML=inv?invView():loginView();return}
 $('who').innerHTML=`<span>${esc(me.name)}</span><button id="out">${t('out')}</button>`;
 const h=location.hash.slice(1),r=V[h]&&(h!='invite'||me.is_admin)&&(h!='board'||me.on_board)?h:/^[ndt]-/.test(h)?h:'news',tab=V[r]?r:{n:'news',d:'docs',t:'talk'}[r[0]];
 const nav=()=>{const u=me.on_board&&tab!='board'?unread():0;$('nav').innerHTML=['news','docs','talk',...(me.on_board?['board']:[]),...(me.is_admin?['invite']:[])].map(k=>`<a href="#${k}"${k==tab?' aria-current="page"':''}>${t(k=='invite'?'people':k)}${k=='board'&&u?` <span class="new">${u}</span>`:''}</a>`).join('')};nav();
 let out;try{D=D||await S.all();out=V[r]?V[r]():await one(r)}catch{out=`<div class="wrap"><p class="err">${t('fail')}</p></div>`}
 if(n!=turn)return;main.innerHTML=out;if(r=='board'&&D){readAll();down();if(focus)poll()}if(D)nav();
 main.querySelectorAll('.body table').forEach(b=>{const hs=[...b.querySelectorAll('thead th')].map(x=>x.textContent);b.querySelectorAll('tbody tr').forEach(w=>[...w.cells].forEach((c,i)=>c.dataset.h=hs[i]||''))});
 main.querySelectorAll('.body a[href^="http"]').forEach(a=>{a.target='_blank';a.rel='noopener'});
 if(focus)main.focus({preventScroll:true})}
const again=async()=>{D=await S.all();await draw()};
addEventListener('hashchange',()=>{if(location.hash=='#main')return;readInv(location.hash);scrollTo(0,0);draw(1)});
document.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.l){L=d.l;try{localStorage.setItem('lang',L)}catch{}const keep=[...main.querySelectorAll('textarea,input:not([type=password])')].map(x=>[x.id,x.value]);await draw();keep.forEach(([i,v])=>{const x=i&&$(i);if(x)x.value=v})}
 else if(b.id=='out'){await S.logout();me=D=null;location.hash='';draw()}
 else if('f'in d){filt=d.f;draw()}
 else if(d.open){openC.has(d.open)?openC.delete(d.open):openC.add(d.open);const a=$('a-'+d.open);a.outerHTML=item(target(d.open));const x=$('a-'+d.open);(x.querySelector('textarea')||x.querySelector('[data-open]')).focus({preventScroll:true})}
 else if(d.del){if(!b.dataset.sure){b.dataset.sure=1;b.textContent=t('sure')}else try{await S.del(d.del,d.in);await again()}catch{b.textContent=t('fail')}}
 else if(d.edit){const c=D.comments.find(c=>c.id==d.edit),x=b.closest('.c');x.innerHTML=`<form data-ed="${esc(c.id)}"><label for="ed">${t('edit')}</label><textarea id="ed" maxlength="5000" required>${esc(c.body)}</textarea><button class="btn">${t('send')}</button> <button type="button" class="lnk" id="cx">${t('cancel')}</button></form>`;$('ed').focus()}
 else if(b.id=='cx')draw();
 else if(b.id=='nt'){$('add').innerHTML=`<form id="tf"><label for="k">${t('kind')}</label><select id="k">${['Question','Idea','Concern'].map(k=>`<option value="${k}">${t(k)}</option>`).join('')}</select><label for="ti">${t('title')}</label><input id="ti" maxlength="140" required><label for="de">${t('more')}</label><textarea id="de" maxlength="5000"></textarea><button class="btn">${t('send')}</button><button type="button" class="lnk" id="cx">${t('cancel')}</button></form>`;$('ti').focus()}
 else if(b.id=='cp'){try{await navigator.clipboard.writeText($('lk').value);b.textContent=t('copied')}catch{$('lk').select()}}});
document.addEventListener('submit',async e=>{e.preventDefault();const f=e.target,b=f.querySelector('.btn');b.disabled=true;
 try{
  if(f.id=='lg'){await S.login($('e')?.value.trim(),$('p')?.value);D=null;await draw(1)}
  else if(f.id=='pl'){if(!readInv($('pk').value))throw 'badl';await draw();$('np').focus()}
  else if(f.id=='iv'){if(inv.token){const{data,error:x}=await sb.functions.invoke('invite',{body:{token:inv.token}});if(x)throw x.context?.status==410?'dead':'fail';const{error}=await sb.auth.verifyOtp({token_hash:data.token_hash,type:'recovery'});if(error)throw 'dead';inv.token=null}const{error}=await sb.auth.updateUser({password:$('np').value});if(error)throw 'fail';inv=null;history.replaceState(null,'',location.pathname);await S.who();await draw(1)}
  else if(f.id=='ch'){const x=$('m'),v=x.value.trim();await S.put('chat',{body:v});x.value='';if(/claude/i.test(v))ask();D.chat=await S.chat();$('log').innerHTML=chatLog();down();readAll();x.focus()}
  else if(f.dataset.on){await S.put('comments',{on_id:f.dataset.on,body:f.querySelector('textarea').value.trim()});await again()}
  else if(f.dataset.ed){await S.edit(f.dataset.ed,$('ed').value.trim());await again()}
  else if(f.id=='tf'){const a=$('ti').value.trim(),m=$('de').value.trim();await S.put('topics',{id:'t-'+(crypto.randomUUID?.()||Date.now()),kind:$('k').value,title_is:a,title_en:a,body_is:m,body_en:m});await again()}
  else if(f.id=='inv'){const l=await S.invite({name:$('i-n').value.trim(),email:$('i-e').value.trim(),lang:$('i-l').value});$('res').innerHTML=`<input id="lk" readonly value="${esc(l)}" aria-label="${t('mk')}"><button class="btn" id="cp" type="button" style="margin-top:10px">${t('copy')}</button>`;f.reset();try{D=await S.all();$('mems').innerHTML=memRows()}catch{}}
 }catch(k){fail(f,k)}b.disabled=false});
document.addEventListener('change',async e=>{const x=e.target;if(!x.dataset.b)return;x.disabled=true;try{await S.board(x.dataset.b,x.checked);const m=D.members.find(m=>m.id==x.dataset.b);m.on_board=x.checked;if(m.id==me.id){me.on_board=x.checked;D=null;await draw()}}catch{x.checked=!x.checked;fail(x.closest('li'),'fail')}x.disabled=false});
// Enter sends on a computer; on a phone it makes a new line
document.addEventListener('keydown',e=>{if(e.target.id=='m'&&e.key=='Enter'&&!e.shiftKey&&!e.isComposing&&matchMedia('(pointer:fine)').matches){e.preventDefault();e.target.form.requestSubmit()}});
(async()=>{main.innerHTML=`<div class="wrap"><p>${t('load')}</p></div>`;readInv(location.hash);
 try{seen=localStorage.getItem('seen')||'';await S.start()}catch{me=null}
 await draw();if(me)try{localStorage.setItem('seen',new Date().toISOString())}catch{}})();
}
