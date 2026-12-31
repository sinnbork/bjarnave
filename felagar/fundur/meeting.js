{
const $=i=>document.getElementById(i),main=$('main'),cfg=window.HUB,sb=supabase.createClient(cfg.url,cfg.key);
const T={sub:['Fundur','Meeting'],login:['Skráðu þig fyrst inn á félagasvæðið','Log in to the members’ area first'],go:['Opna félagasvæðið','Open the members’ area'],adm:['Aðeins sá sem stýrir svæðinu getur haldið fund hér.','Only the person who runs this area can hold a meeting here.'],
h:['Nýr fundur','New meeting'],hp:['Talið bara saman. Punktarnir birtast á skjánum jafnóðum.','Just talk. The notes appear on the screen as you go.'],title:['Heiti fundar','Name of the meeting'],dt:['Stofnfundur','Founding meeting'],
ag:['Dagskrá, eitt atriði í línu','Agenda, one item per line'],pe:['Hver eru á fundinum?','Who is at the meeting?'],peh:['Nöfn með kommu á milli. Þau hjálpa til við að skrifa nöfnin rétt.','Names with commas between them. It helps get the names right.'],
nl:['Tungumál punktanna','Language of the notes'],mic:['Hljóðnemi','Microphone'],test:['Prófa hljóðnemann','Test the microphone'],testp:['Talaðu frá hinum enda borðsins. Strikið á að hreyfast greinilega.','Speak from the far end of the table. The bar should move clearly.'],
eng:['Hvað breytir tali í texta?','What turns speech into text?'],e1:['ElevenLabs: íslenska og enska í bland','ElevenLabs: Icelandic and English mixed'],e2:['Chrome: aðeins íslenska','Chrome: Icelandic only'],e3:['Chrome: aðeins enska','Chrome: English only'],
con:['Áður en byrjað er: lesið þetta upp','Before you start: read this out'],
c1:['Fundurinn er tekinn upp til að skrifa punkta og fundargerð.','The meeting is recorded so that notes and minutes can be written.'],
c2:['Hljóðið er sent til ElevenLabs, eða Google ef Chrome er valið, sem breytir því í texta. Claude frá Anthropic les textann og skrifar punktana. Fyrirtækin geta unnið gögnin utan Evrópu og geymt sitt eintak um tíma.','The sound is sent to ElevenLabs, or to Google if Chrome is chosen, which turns it into text. Claude, made by Anthropic, reads the text and writes the notes. These companies may handle the data outside Europe and keep their own copy for a time.'],
c3:['Upptakan sjálf er geymd í þessari tölvu. Textinn og punktarnir eru líka geymdir á læsta svæðinu okkar og aðeins sá sem stýrir því sér þá.','The recording itself is kept on this computer. The text and notes are also kept in our locked area, where only the person who runs it can see them.'],
c4:['Þegar hópurinn hefur samþykkt fundargerðina eyðum við upptökunni og textanum hjá okkur.','Once the group has approved the minutes, we delete our recording and transcript.'],
c5:['Hver sem er getur beðið um hlé hvenær sem er. Á meðan er ekkert tekið upp.','Anyone can ask for a pause at any time. Nothing is recorded then.'],
c6:['Fundargerð verður birt opinberlega svo hægt sé að fylgjast með starfinu. Upptakan og textinn birtast ekki. Enginn er nafngreindur án samþykkis.','Minutes will be published so that people can follow our work. The recording and the transcript will not. Nobody is named without their consent.'],
ok:['Öll sem eru á staðnum hafa heyrt þetta og samþykkja það','Everyone here has heard this and agrees'],start:['Byrja fundinn','Start the meeting'],openl:['Opna síðasta fund','Open the last meeting'],
mh:['Fundargerð til birtingar','Minutes to publish'],mp:['Claude skrifar drög eftir punktunum, ekki eftir upptökunni. Lesið þau yfir og lagið. Ekkert birtist fyrr en þið hafið samþykkt fundargerðina og hún er sett á vefinn.','Claude writes a draft from the notes, not from the recording. Read it and correct it. Nothing is published until you have approved the minutes and they are put on the website.'],mn:['Hverja má nafngreina?','Who may be named?'],mnh:['Aðeins þau sem hafa samþykkt það. Autt þýðir að enginn er nafngreindur.','Only people who have agreed. Empty means nobody is named.'],mg:['Skrifa drög','Write a draft'],mw:['Claude skrifar…','Claude is writing…'],mt2:['Drögin','The draft'],md:['Sækja fundargerðina','Download the minutes'],mc:['Þessi nöfn eru í textanum án samþykkis: ','These names are in the text without consent: '],
cont:['Halda síðasta fundi áfram','Continue the last meeting'],
rec:['Í upptöku','Recording'],paused:['Hlé, ekkert tekið upp','Paused, nothing is recorded'],pause:['Gera hlé','Pause'],res:['Halda áfram','Resume'],end:['Ljúka fundi','End the meeting'],sure:['Ljúka núna?','End now?'],
now:['Til umræðu','Being discussed'],decision:['Ákveðið','Decided'],todo:['Verkefni','To do'],question:['Opnar spurningar','Open questions'],point:['Punktar úr umræðunni','Points from the discussion'],oth:['Annað','Other'],emp:['Ekkert enn','Nothing yet'],add:['Bæta við','Add'],del:['Eyða þessum punkti','Delete this note'],
said:['Það sem er sagt','What is being said'],who:['Hver er hver?','Who is who?'],sp:['Rödd','Voice'],
s0:['Tengist…','Connecting…'],s1:['Hlustar','Listening'],s2:['Claude skrifar…','Claude is writing…'],s3:['Sambandið datt út, tengist aftur. Upptakan heldur áfram.','The connection dropped, reconnecting. The recording goes on.'],s4:['Punktarnir uppfærðust ekki. Reynt aftur eftir smástund.','The notes didn’t update. Trying again shortly.'],s5:['Tal í texta virkar ekki núna. Upptakan heldur áfram og hægt er að skrifa punktana eftir á.','Speech to text isn’t working right now. The recording goes on, and the notes can be written afterwards.'],
fin:['Fundinum er lokið','The meeting is over'],finp:['Farið yfir punktana saman áður en þeir verða að fundargerð. Smelltu á punkt til að leiðrétta hann.','Go through the notes together before they become minutes. Click a note to correct it.'],tidy:['Claude fer einu sinni yfir allan fundinn…','Claude is going through the whole meeting once…'],
dn:['Sækja punktana','Download the notes'],ds:['Sækja textann','Download the transcript'],da:['Sækja upptökuna','Download the recording'],wipe:['Eyða upptöku og texta','Delete recording and transcript'],wipes:['Eyða endanlega?','Delete for good?'],wiped:['Upptökunni og textanum var eytt. Punktarnir eru eftir.','The recording and transcript are deleted. The notes remain.'],
nomic:['Vafrinn fær ekki að nota hljóðnemann. Leyfðu það vinstra megin við vefslóðina og reyndu aftur.','The browser isn’t allowed to use the microphone. Allow it to the left of the web address and try again.'],nokey:['ElevenLabs er ekki tengt. Veldu Chrome eða tengdu ElevenLabs fyrst.','ElevenLabs isn’t connected. Choose Chrome, or connect ElevenLabs first.'],nosr:['Þessi vafri kann þetta ekki. Notaðu Chrome í tölvu.','This browser can’t do that. Use Chrome on a computer.'],fail:['Þetta tókst ekki. Reyndu aftur.','That didn’t work. Please try again.']};
const A=[['Stofnsamningur og samþykktir','Founding agreement and bylaws'],['Kosning stjórnar og varamanns','Electing the board and a deputy'],['Skoðunarmaður reikninga og varamaður','Someone to check the accounts, and a deputy'],['Félagsgjald','Membership fee']];
let L='is';try{L=localStorage.getItem('meeting-lang')=='en'?'en':'is'}catch{}
const t=k=>T[k][L=='is'?0:1],esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),KINDS=['decision','todo','question','point'];
let M=null,view='set',topics=[],names='',state='s0',run=null,busy=false,saveT=0,saveQ=Promise.resolve();
// M: {id,title,at,agenda:[],people,lang,eng,ms,part,notes:[{id,kind,topic,text,who,own}],gone:[],lines:[{c,seg,sp,text,ms}],who:{},cur,done,n}

// ---------- keeping things safe ----------
const store=()=>{try{localStorage.setItem('meeting',JSON.stringify(M))}catch{}};
const upload=()=>saveQ=saveQ.then(()=>sb.from('meetings').upsert({id:M.id,title:M.title,started_at:M.at,updated_at:new Date().toISOString(),data:M})).then(r=>!r.error,()=>false);
const keep=()=>{store();clearTimeout(saveT);saveT=setTimeout(upload,3000)};
const idb=()=>new Promise((ok,no)=>{const r=indexedDB.open('meeting',1);r.onupgradeneeded=()=>r.result.createObjectStore('sound',{autoIncrement:true});r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
const tx=async(mode,f)=>{const d=await idb();return new Promise((ok,no)=>{const x=d.transaction('sound',mode),r=f(x.objectStore('sound'));x.oncomplete=()=>{d.close();ok(r?.result)};x.onerror=()=>no(x.error)})};
const call=async body=>{const{data,error}=await sb.functions.invoke('meeting',{body});if(error)throw error;return data};

// ---------- notes ----------
const nid=()=>'n'+(++M.n),topicOf=x=>Number.isInteger(x)&&x>0&&x<=M.agenda.length?x:0;
const spk=l=>l.sp==null?'':M.who[l.sp]||t('sp')+' '+(Object.keys(M.who).indexOf(l.sp)+1);
const talk=ls=>ls.map(l=>{const s=spk(l);return(s?s+': ':'')+l.text}).join('\n');
const forClaude=()=>M.notes.map(n=>`[${n.id}] ${n.kind}, topic ${n.topic}${n.own?', locked':''}: ${n.text}${n.who?` (${n.who})`:''}`).join('\n');
const apply=r=>{for(const c of r.changes||[]){const n=M.notes.find(n=>n.id==c.id),txt=String(c.text||'').trim();
  if(c.op=='add'&&txt)M.notes.push({id:nid(),kind:c.kind,topic:topicOf(c.topic),text:txt,who:c.kind=='todo'?c.who:'',t:Date.now()});
  else if(n&&!n.own&&n.id!=editing){if(c.op=='remove')M.notes=M.notes.filter(x=>x!=n);else if(c.op=='edit'&&txt)Object.assign(n,{kind:c.kind,topic:topicOf(c.topic),text:txt,who:c.kind=='todo'?c.who:'',t:Date.now()})}}
 M.cur=topicOf(r.current_topic)||M.cur};
let read=0,bad=0;
const update=async(final)=>{if(busy)return;const ls=M.lines.slice(final?0:read),upto=M.lines.length;if(!ls.length||(!final&&talk(ls).length<60))return;busy=true;status();
 try{const r=await call({do:'notes',final:!!final,lang:M.lang,agenda:M.agenda.map((a,i)=>i+1+'. '+a).join('\n'),people:M.people,notes:forClaude(),gone:M.gone.join('\n'),before:final?'':talk(M.lines.slice(Math.max(0,read-15),read)),said:talk(ls)});
  if(r?.status!='ok')throw 0;apply(r);read=upto;bad=0;M.read=read;keep();notes()}catch{bad++}
 busy=false;status()};

// ---------- hearing ----------
const line=(o)=>{M.lines.push({ms:clock(),...o});store();log()};
let conn=0;
const eleven=()=>{let ws,stop=false,q=[],tries=0,me=0,seg=0;
 const url=k=>{const p=new URLSearchParams({model_id:'scribe_v3_live',token:k,audio_format:'pcm_16000',commit_strategy:'vad',diarize:'true',infer_speaker_names:'true',multilang_mode:'true',language_code:'is'});p.append('secondary_languages','en');for(const w of['Bjarnavé',...M.people.split(',').map(x=>x.trim()).filter(x=>x&&x.length<=20)].slice(0,50))p.append('keyterms',w);return(window.STT_TEST||'wss://api.elevenlabs.io')+'/v1/speech-to-text/realtime?'+p};
 const go=async()=>{if(stop)return;let k;try{k=await call({do:'token'})}catch{}if(stop)return;if(k?.status!='ok')return again(k?.status=='refused');
  me=++conn;seg=0;ws=new WebSocket(url(k.token));const mine=ws;
  ws.onmessage=e=>{const m=JSON.parse(e.data),key=s=>s==null?null:me+'/'+s;switch(m.message_type){
   case'session_started':tries=0;state='s1';status();break;
   case'partial_transcript':part(m.text);break;
   case'committed_transcript':if(m.text?.trim())line({c:me,seg:m.segment_index??seg,text:m.text.trim()});seg++;part('');break;
   case'diarized_transcript':{const i=M.lines.findIndex(l=>l.c==me&&l.seg==m.segment_index);if(i<0)break;const out=[];for(const w of m.words||[]){const s=w.type=='spacing'&&out.length?out[out.length-1].sp:key(w.speaker_id);const l=out[out.length-1];if(l&&l.sp==s)l.text+=w.text;else out.push({...M.lines[i],sp:s,text:w.text})}
     const f=out.map(l=>({...l,text:l.text.trim()})).filter(l=>l.text);if(!f.length)break;f.forEach(l=>{if(l.sp&&!(l.sp in M.who))M.who[l.sp]=''});if(i<read)read+=f.length-1;M.lines.splice(i,1,...f);store();log();who();break}
   case'speakers_merged':{const a=key(m.from_speaker_id),b=key(m.to_speaker_id);M.lines.forEach(l=>{if(l.sp==a)l.sp=b});M.who[b]=M.who[b]||M.who[a]||'';delete M.who[a];store();log();who();break}
   case'speaker_names':for(const[s,n]of Object.entries(m.speaker_names||{}))if(!M.who[key(s)])M.who[key(s)]=n;log();who();break;
   case'warning':console.warn('stt',m.warning);break;
   default:if(m.error)console.warn('stt',m.message_type,m.error)}};
  ws.onclose=()=>{if(ws==mine&&!stop)again()}};
 const again=hard=>{tries++;state=hard||tries>4?'s5':'s3';status();setTimeout(go,Math.min(30000,1000*2**tries))};
 const send=buf=>{let s='';new Uint8Array(buf).forEach(b=>s+=String.fromCharCode(b));ws.send(JSON.stringify({message_type:'input_audio_chunk',audio_base_64:btoa(s),commit:false,sample_rate:16000}))};
 go();
 return{sound(b){q.push(b);if(q.length>480)q.shift();if(ws?.readyState==1&&state=='s1')while(q.length)send(q.shift())},
  async stop(){stop=true;if(ws?.readyState==1){try{ws.send(JSON.stringify({message_type:'input_audio_chunk',audio_base_64:'',commit:true,sample_rate:16000}))}catch{}await new Promise(r=>setTimeout(r,2500));ws.close()}part('')}}};
const chrome=lang=>{const R=window.SpeechRecognition||window.webkitSpeechRecognition;let r,stop=false;
 const go=()=>{if(stop)return;r=new R();r.lang=lang;r.continuous=r.interimResults=true;
  r.onstart=()=>{state='s1';status()};r.onresult=e=>{let p='';for(let i=e.resultIndex;i<e.results.length;i++){const x=e.results[i][0].transcript.trim();if(e.results[i].isFinal){if(x)line({text:x})}else p+=x+' '}part(p)};
  r.onerror=e=>{if(!['no-speech','aborted'].includes(e.error)){state='s5';status()}};r.onend=()=>setTimeout(go,300);try{r.start()}catch{}};go();
 return{sound(){},async stop(){stop=true;r.stop();await new Promise(x=>setTimeout(x,1200));part('')}}};

// ---------- microphone and recording ----------
const micOn=id=>navigator.mediaDevices.getUserMedia({audio:{deviceId:id?{exact:id}:undefined,channelCount:1,echoCancellation:false,noiseSuppression:true,autoGainControl:true}});
const clock=()=>M.ms+(run?Date.now()-run.t0:0),hms=ms=>new Date(ms).toISOString().slice(11,19);
const begin=async()=>{const stream=await micOn(M.mic);state='s0';const ac=new AudioContext({sampleRate:16000});await ac.audioWorklet.addModule('mic.js');
 const stt=M.eng=='e1'?eleven():chrome(M.eng=='e2'?'is-IS':'en-US'),src=ac.createMediaStreamSource(stream),w=new AudioWorkletNode(ac,'mic');w.port.onmessage=e=>stt.sound(e.data);src.connect(w);
 const part=++M.part,mr=new MediaRecorder(stream,{mimeType:'audio/webm;codecs=opus',audioBitsPerSecond:48000});mr.ondataavailable=e=>{if(e.data.size)tx('readwrite',s=>s.add({m:M.id,part,b:e.data})).catch(()=>{})};mr.start(5000);
 run={stream,ac,stt,mr,t0:Date.now()};try{run.lock=await navigator.wakeLock?.request('screen')}catch{}
 stream.getAudioTracks()[0].onended=()=>{if(run)halt()};run.tick=setInterval(()=>{const e=$('clk');if(e)e.textContent=hms(clock())},1000);run.loop=setInterval(()=>update(),40000)};
const halt=async()=>{const r=run;if(!r)return;M.ms=clock();run=null;clearInterval(r.tick);clearInterval(r.loop);const rec=new Promise(ok=>{r.mr.onstop=ok});if(r.mr.state!='inactive')r.mr.stop();r.stream.getTracks().forEach(x=>x.stop());bar();await r.stt.stop();await r.ac.close();r.lock?.release().catch(()=>{});keep();await Promise.race([rec,new Promise(x=>setTimeout(x,2000))])};
document.addEventListener('visibilitychange',async()=>{if(!document.hidden&&run)try{run.lock=await navigator.wakeLock?.request('screen')}catch{}});
addEventListener('beforeunload',e=>{if(run)e.preventDefault()});

// ---------- drawing ----------
let editing='';
const status=()=>{const e=$('stat');if(!e)return;const k=!run?null:state=='s5'||state=='s3'?state:bad?'s4':busy?'s2':state;e.textContent=k?t(k):busy?t('s2'):'';e.className='stat'+(['s3','s4','s5'].includes(k)?' bad':'')};
const bar=()=>{$('sub').textContent=M&&view!='set'?M.title:t('sub');$('bar').innerHTML=view=='live'?`<span class="rec${run?'':' off'}">${t(run?'rec':'paused')} <span id="clk">${hms(clock())}</span></span><button id="pz">${t(run?'pause':'res')}</button><button id="fin">${t('end')}</button>`:'';document.documentElement.lang=L;document.querySelectorAll('[data-l]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l==L))};
const one=n=>n.id==editing?`<div class="n"><textarea id="ed" data-n="${n.id}" maxlength="600">${esc(n.text)}</textarea></div>`:`<div class="n${Date.now()-n.t<5000?' fresh':''}"><button data-ed="${n.id}">${n.who?`<b>${esc(n.who)}:</b> `:''}${esc(n.text)}</button><button class="x" data-x="${n.id}" aria-label="${t('del')}">✕</button></div>`;
const notes=()=>{const e=$('nts');if(!e||(editing&&$('ed')))return;const of=k=>M.notes.filter(n=>n.kind==k),list=k=>of(k).map(one).join('')||`<p class="emp">${t('emp')}</p>`,more=k=>`<button class="addn" data-add="${k}">${t('add')}</button>`;
 const pts=of('point'),ord=[...new Set(pts.map(n=>n.topic))].sort((a,b)=>(a||999)-(b||999)),y=e.scrollTop;
 e.innerHTML=(view=='done'?`<h1>${t('fin')}</h1><p class="hint">${t('finp')}</p><p id="msg" class="hint" role="status"></p><div class="done"><button class="btn" id="dn">${t('dn')}</button>${M.wiped?'':`<button class="btn two" id="ds">${t('ds')}</button><button class="btn two" id="da">${t('da')}</button><button class="btn two" id="wp">${t('wipe')}</button>`}</div>`
  :`<p class="now">${M.cur?t('now')+`<b>${esc(M.agenda[M.cur-1])}</b>`:`<b>${esc(M.title)}</b>`}</p>`)
  +`<div class="cols">${['decision','todo','question'].map(k=>`<section class="k-${k}"><h2>${t(k)}</h2>${list(k)}${more(k)}</section>`).join('')}</div><section class="pts"><h2>${t('point')}</h2>${ord.map(o=>`<h3>${o?esc(M.agenda[o-1]):t('oth')}</h3>${pts.filter(n=>n.topic==o).map(one).join('')}`).join('')||`<p class="emp">${t('emp')}</p>`}${more('point')}</section>`+(view=='done'?minutes():'');e.scrollTop=y;named()};
// people at the meeting whose names are in the public draft without being listed as allowed (Icelandic names change endings, so compare the stem)
const stem=x=>x.toLowerCase().slice(0,Math.max(3,x.length-2)),first=s=>s.split(',').map(x=>x.trim()).filter(Boolean);
const named=()=>{const e=$('mm');if(!e)return;const yes=first(M.named||'').map(x=>stem(x.split(' ')[0])),ws=(M.minutes||'').toLowerCase().split(/[^\p{L}]+/u);const hit=[...new Set([...first(M.people),...Object.values(M.who).filter(Boolean)])].filter(p=>{const s=stem(p.split(' ')[0]);return!yes.includes(s)&&ws.some(w=>w.startsWith(s)&&w.length<=s.length+4)});e.textContent=hit.length?t('mc')+hit.join(', '):''};
const minutes=()=>`<section class="pts min"><h2>${t('mh')}</h2><p class="hint">${t('mp')}</p><label for="mnm">${t('mn')}</label><input id="mnm" value="${esc(M.named||'')}"><p class="hint">${t('mnh')}</p><label for="ml">${t('nl')}</label><select id="ml"><option value="is">Íslenska</option><option value="en"${M.mlang=='en'?' selected':''}>English</option></select><div class="done"><button class="btn" id="mk">${t('mg')}</button></div>${M.minutes?`<label for="mtx">${t('mt2')}</label><textarea id="mtx">${esc(M.minutes)}</textarea>`:''}<p id="mm" class="err" role="status"></p>${M.minutes?`<div class="done"><button class="btn two" id="mdl">${t('md')}</button></div>`:''}</section>`;
const log=()=>{const e=$('log2');if(!e)return;const end=e.scrollHeight-e.scrollTop-e.clientHeight<60;let s;e.innerHTML=M.lines.slice(-150).map(l=>{const n=spk(l),h=n&&n!=s?`<b>${esc(n)}</b>`:'';s=n;return`<p>${h}${esc(l.text)}</p>`}).join('')+`<p id="part"></p>`;if(end)e.scrollTop=e.scrollHeight};
const part=x=>{const p=$('part');if(!p)return;const e=$('log2'),end=e.scrollHeight-e.scrollTop-e.clientHeight<60;p.textContent=x;if(end)e.scrollTop=e.scrollHeight};
const who=()=>{const e=$('wh');if(!e||e.contains(document.activeElement))return;const k=Object.keys(M.who);e.hidden=!k.length;e.innerHTML=`<b>${t('who')}</b>`+k.map((s,i)=>`<label>${t('sp')} ${i+1}<input data-w="${esc(s)}" value="${esc(M.who[s])}" list="ppl"></label>`).join('')+`<datalist id="ppl">${M.people.split(',').map(p=>`<option value="${esc(p.trim())}">`).join('')}</datalist>`};
const draw=()=>{bar();
 if(view=='out'||view=='adm'){main.innerHTML=`<div class="wrap set"><h1>${t(view=='out'?'login':'adm')}</h1><a class="btn" href="../">${t('go')}</a></div>`;return}
 if(view=='set'){let old=null;try{old=JSON.parse(localStorage.getItem('meeting'))}catch{}
  main.innerHTML=`<div class="wrap set"><h1>${t('h')}</h1><p class="hint">${t('hp')}</p>${old?`<button class="btn two" id="${old.done?'op':'ct'}">${t(old.done?'openl':'cont')}</button>`:''}<form id="sf"><label for="ti">${t('title')}</label><input id="ti" value="${t('dt')}" maxlength="200" required><label for="ag">${t('ag')}</label><textarea id="ag">${esc([...A.map(a=>a[L=='is'?0:1]),...topics.map(x=>L=='is'?x.title_is:x.title_en)].join('\n'))}</textarea><label for="pe">${t('pe')}</label><input id="pe" value="${esc(names)}"><p class="hint">${t('peh')}</p><label for="nl">${t('nl')}</label><select id="nl"><option value="is">Íslenska</option><option value="en">English</option></select><label for="en">${t('eng')}</label><select id="en">${['e1','e2','e3'].map(k=>`<option value="${k}">${t(k)}</option>`).join('')}</select><label for="mi">${t('mic')}</label><select id="mi"><option value="">–</option></select><button type="button" class="lnk" id="mt">${t('test')}</button><div id="mv" hidden><p class="hint">${t('testp')}</p><div class="meter"><i id="mb"></i></div></div><h2>${t('con')}</h2><ul>${['c1','c2','c3','c4','c6','c5'].map(k=>`<li>${t(k)}</li>`).join('')}</ul><label class="tick"><input type="checkbox" id="ok" required>${t('ok')}</label><button class="btn">${t('start')}</button></form></div>`;return}
 main.innerHTML=`<div class="live"><div class="notes" id="nts"></div><section class="said"><h2>${t('said')}</h2><div id="log2" tabindex="0"></div><div id="wh" class="who2" hidden></div><p id="stat" class="stat" role="status"></p></section></div>`;notes();log();who();status()};
const err=(k,at)=>{let e=at.querySelector('.err');if(!e){e=document.createElement('p');e.className='err';e.setAttribute('role','alert');at.append(e)}e.textContent=t(k)};
let mtest=null;const offTest=()=>{if(mtest){clearInterval(mtest.i);mtest.s.getTracks().forEach(x=>x.stop());mtest.a.close();mtest=null}};
const save=(name,blob)=>{const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000)};
const file=()=>M.title.replace(/[^\p{L}\p{N}]+/gu,'-')+'-'+M.at.slice(0,10);
const asText=()=>`${M.title}, ${M.at.slice(0,10)}\n`+KINDS.map(k=>`\n${t(k).toUpperCase()}\n`+(M.notes.filter(n=>n.kind==k).map(n=>`- ${n.who?n.who+': ':''}${n.text}${k=='point'&&n.topic?` [${M.agenda[n.topic-1]}]`:''}`).join('\n')||t('emp'))+'\n').join('');
const finish=async()=>{view='done';M.done=true;await halt();while(busy)await new Promise(r=>setTimeout(r,300));draw();$('msg').textContent=t('tidy');await update(true);draw();if(bad)$('msg').textContent=t('s4');clearTimeout(saveT);store();await upload()};
const start=async at=>{offTest();if(M.eng!='e1'&&!(window.SpeechRecognition||window.webkitSpeechRecognition))return err('nosr',at);
 if(M.eng=='e1'){let k;try{k=await call({do:'token'})}catch{}if(k?.status!='ok')return err(k?.status=='off'?'nokey':'fail',at)}
 try{await begin()}catch(e){console.warn(e);return err('nomic',at)}view='live';keep();draw()};
document.addEventListener('submit',async e=>{e.preventDefault();const f=e.target,b=f.querySelector('.btn');b.disabled=true;
 M={id:crypto.randomUUID(),title:$('ti').value.trim(),at:new Date().toISOString(),agenda:$('ag').value.split('\n').map(x=>x.trim()).filter(Boolean),people:$('pe').value.trim(),lang:$('nl').value,eng:$('en').value,mic:$('mi').value,ms:0,part:0,notes:[],gone:[],lines:[],who:{},cur:0,n:0};read=0;await start(f);b.disabled=false});
document.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.l){if(d.l==L)return;const v=view=='set'?['ti','pe','nl','en','mi'].map(i=>[i,$(i)?.value]):[];L=d.l;try{localStorage.setItem('meeting-lang',L)}catch{}offTest();draw();v.forEach(([i,x])=>{if(i=='pe'&&$(i))$(i).value=x});if(view=='set')mics()}
 else if(b.id=='ct'){if(!$('ok').checked){$('ok').reportValidity();return}try{M=JSON.parse(localStorage.getItem('meeting'))}catch{return}read=M.read||0;conn=Math.max(0,...M.lines.map(l=>l.c||0));b.disabled=true;await start($('sf'));b.disabled=false}
 else if(b.id=='op'){try{M=JSON.parse(localStorage.getItem('meeting'))}catch{return}offTest();view='done';draw()}
 else if(b.id=='mk'){b.disabled=true;b.textContent=t('mw');M.named=$('mnm').value.trim();M.mlang=$('ml').value;let r;try{r=await call({do:'minutes',lang:M.mlang,title:M.title,date:M.at.slice(0,10),named:M.named,agenda:M.agenda.join('\n'),notes:asText()})}catch{}if(r?.status=='ok'){M.minutes=r.text;keep();notes();$('mtx').focus({preventScroll:true})}else{b.disabled=false;b.textContent=t('mg');$('mm').textContent=t('fail')}}
 else if(b.id=='mdl')save(file()+(M.mlang=='en'?'-minutes':'-fundargerd')+'.txt',new Blob(['\ufeff'+M.minutes],{type:'text/plain'}));
 else if(b.id=='mt'){offTest();try{const s=await micOn($('mi').value),a=new AudioContext(),n=a.createAnalyser(),z=new Float32Array(n.fftSize);a.createMediaStreamSource(s).connect(n);$('mv').hidden=false;mtest={s,a,i:setInterval(()=>{n.getFloatTimeDomainData(z);const v=Math.sqrt(z.reduce((x,y)=>x+y*y,0)/z.length);if($('mb'))$('mb').style.width=Math.min(100,v*600)+'%'},80)};mics()}catch{err('nomic',$('sf'))}}
 else if(b.id=='pz'){b.disabled=true;if(run){await halt();bar();status();update()}else{try{await begin()}catch{err('nomic',$('nts'))}bar();status()}}
 else if(b.id=='fin'){if(!d.sure){d.sure=1;b.textContent=t('sure')}else{b.disabled=true;await finish()}}
 else if(d.ed){editing=d.ed;const n=M.notes.find(n=>n.id==d.ed);b.closest('.n').outerHTML=one(n);const x=$('ed');x.focus();x.setSelectionRange(x.value.length,x.value.length)}
 else if(d.x){const n=M.notes.find(n=>n.id==d.x);M.gone.push(n.text);M.notes=M.notes.filter(x=>x!=n);keep();notes()}
 else if(d.add){const n={id:nid(),kind:d.add,topic:d.add=='point'?M.cur:0,text:'',own:true};M.notes.push(n);editing='';notes();const y=[...document.querySelectorAll('[data-ed]')].find(x=>x.dataset.ed==n.id);y.click()}
 else if(b.id=='dn')save(file()+'.txt',new Blob(['\ufeff'+asText()],{type:'text/plain'}));
 else if(b.id=='ds')save(file()+(L=='is'?'-texti':'-transcript')+'.txt',new Blob(['\ufeff'+M.lines.map(l=>`${hms(l.ms)} ${spk(l)?spk(l)+': ':''}${l.text}`).join('\n')],{type:'text/plain'}));
 else if(b.id=='da'){const all=(await tx('readonly',s=>s.getAll())).filter(x=>x.m==M.id),ps=[...new Set(all.map(x=>x.part))];ps.forEach((p,i)=>save(file()+(ps.length>1?'-'+(i+1):'')+'.webm',new Blob(all.filter(x=>x.part==p).map(x=>x.b),{type:'audio/webm'})))}
 else if(b.id=='wp'){if(!d.sure){d.sure=1;b.textContent=t('wipes');return}b.disabled=true;const old=M.lines;M.lines=[];M.wiped=true;clearTimeout(saveT);store();const ok=await upload();if(!ok){M.lines=old;M.wiped=false;store();b.disabled=false;$('msg').textContent=t('fail');return}await tx('readwrite',s=>s.clear());draw();$('msg').textContent=t('wiped')}});
const endEdit=x=>{if(!editing)return;const n=M.notes.find(n=>n.id==editing),v=x.value.trim();editing='';if(!v)M.notes=M.notes.filter(m=>m!=n);else if(v!=n.text){if(n.text&&!n.own)M.gone.push(n.text);n.text=v;n.own=true}keep();x.id='';notes()};
document.addEventListener('focusout',e=>{if(e.target.id=='ed')endEdit(e.target)});
document.addEventListener('keydown',e=>{if(e.target.id=='ed'&&(e.key=='Enter'&&!e.shiftKey||e.key=='Escape')){e.preventDefault();endEdit(e.target)}});
document.addEventListener('input',e=>{if(e.target.id=='mtx'){M.minutes=e.target.value;keep();named()}else if(e.target.id=='mnm'){M.named=e.target.value;keep();named()}});
document.addEventListener('change',e=>{if(e.target.id=='ml'){M.mlang=e.target.value;keep()}const w=e.target.dataset?.w;if(w){M.who[w]=e.target.value.trim();keep();log()}});
const mics=async()=>{try{const d=(await navigator.mediaDevices.enumerateDevices()).filter(x=>x.kind=='audioinput'&&x.deviceId),s=$('mi');if(d.length&&s){const v=s.value;s.innerHTML=d.map(x=>`<option value="${esc(x.deviceId)}">${esc(x.label||'–')}</option>`).join('');if(v)s.value=v}}catch{}};
(async()=>{const{data:s}=await sb.auth.getSession();if(!s.session)view='out';else{const{data:me}=await sb.from('members').select('is_admin').eq('id',s.session.user.id).maybeSingle();if(!me?.is_admin)view='adm';else{const[a,b]=await Promise.all([sb.from('topics').select('title_is,title_en').eq('state','open').order('created_at'),sb.from('members').select('name').order('created_at')]);topics=a.data||[];names=(b.data||[]).map(x=>x.name).join(', ')}}
 draw();if(view=='set')mics()})();
}
