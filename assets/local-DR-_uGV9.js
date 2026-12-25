import{$ as ne,$t as oa,A as tc,An as sf,At as i,B as a,Bt as o,C as s,Cn as c,Ct as l,D as u,Dn as d,Dt as f,E as p,En as m,Et as h,F as g,Fn as _,Ft as v,G,Gt as b,H,Ht as P,I,It as ee,Jt as w,K,Kt as E,L,Lt as O,M as te,Mn as e,Mt as re,N as ie,Nn as k,Nt as A,O as ae,On as oe,Ot as j,P as se,Pn as ce,Pt as M,Q as le,Qt as ue,R as de,Rt as N,S,Sn as F,St as ar,T as uo,Tn as C,Tt as t,U as ao,Ut as ii,V as so,Vt as la,W as co,Wt as D,X as er,Xt as ea,Y as ts,Yt as rr,Z as ir,Zt as lo,_ as aa,_n as R,_t as io,a as ca,an,at,b as nr,bn as z,bt as di,c as es,cn,ct,d as tr,dn,dt,en,et,f as or,fn as sr,ft as cr,g as lr,gt as ur,h as dr,hn as ei,ht as ti,i as ni,in as ri,it,j as ai,jn as oi,jt as si,k as ci,kn as B,kt as li,l as ui,ln,lt,m as ta,mn as na,mt as ra,n as ia,nn,nt,o as sa,on,ot,p as ua,pn as da,pt as eo,q as to,qt as no,r as ro,rn,rt,s as oo,sn,st,tn,tt,u as V,un,ut,v as ns,vn as x,vt as rs,w as is,wn as U,wt as as,x as os,xn as ss,xt as cs,y as ls,yn as us,yt as ds,z as ec,zt as W}from"./index-CIkBZ9Dz.js";var n=e=>RegExp(`(?<![\\p{L}\\p{N}])(?:${e.trim().split(/\s*,\s*/).join(`|`)})(?![\\p{L}\\p{N}])`,`gu`),nc={calma:n(`lo-?fi.*, chill.*, ambient, acoustic.*, bossa nova, jazz.*, nu jazz, soul, neo soul, new age, folk, indie folk, sleep, bedroom pop, dream pop, reggae, city pop, easy listening, soft pop, japanese vgm, study.*, r&b, bedroom.*`),tension:n(`trap, dark trap, trap latino, techno, industrial, electro.*, grime, drill, uk drill, hip hop, underground hip hop, rap, rap en espanol, breakbeat, big beat, bass music, alternative rock, minimal techno`),combate:n(`.*metal, metalcore, deathcore, nu metal, hard rock, .*hardcore, hardstyle, .*punk, phonk, drift phonk, brazilian phonk, drum and bass, dnb, dubstep, breakcore, trap metal, rage rap, edm, j-?rock, anime rock, rapcore, industrial metal, frenchcore, gabber, epic`),misterio:n(`trip hop, dark ambient, darkwave, coldwave, witch house, synthwave, darksynth, ethereal.*, goth.*, dark.*pop, downtempo, psychedelic.*, shoegaze, drone, post-punk, dungeon synth, horror.*, dark jazz, post-rock`),drama:n(`.*ballad.*, balada.*, emo, sad.*, singer-songwriter, orchestral, orchestra, .*classical.*, opera, bolero, ranchera, sad sierreno, .*score, soundtrack, cinematic, indie pop, j-?pop, anime, slowcore, latin pop, piano, tango`)},rc={calma:n(`calm.?, chill, lofi, sleep.*, dream.?, dreaming, sueno.?, rain, lluvia, sunset, atardecer, sunday, domingo, soft, slow, ocean, sea, home, hogar, morning, manana, coffee, cafe, peace, paz, breeze, brisa, spring, primavera, summer, verano, easy, lullaby, nana, clouds?, nubes?, garden, jardin`),tension:n(`run.*, corre.?, danger.*, peligro.*, chase, alarm.*, panic.*, panico, clock, reloj, pressure, presion, paranoi.*, nervous, hunt.*, caceria, enem.*, warning, toxic.?, escape.?, trouble, problemas?, countdown, suspect, sospech.*, crime, crimen, heist, poison, veneno, anxiety, ansiedad`),combate:n(`fight.*, battle.*, batalla.?, war, wars, guerra.?, pelea.?, kill.*, matar, blood.*, sangre, fire, fuego, burn.*, arde.?, rage, rabia, furia, fury, beast, bestia, warrior.?, guerrer.*, sword, espada, attack, ataque, titan.?, hero.*, heroe.?, power, poder, destroy.*, revenge, venganza, monster.?, monstruo.?, thunder.*, trueno, champion.?, unstoppable, savage, demon.?, demonio.?, hell, infierno, phonk, smash, riot, soldier.?, victory, victoria, bones, specialz, kick back, unravel, gurenge`),misterio:n(`myster.*, misteri.*, shadow.?, sombra.?, ghost.?, fantasma.?, dark.*, oscur.*, night.?, noche.?, moon.*, luna.?, secret.?, secreto.?, fog, mist, niebla, haunt.*, witch.*, bruja.?, ritual.?, void, vacio, abyss, abismo, strange.*, extran[oa].?, whisper.?, susurro.?, midnight, medianoche, spirit.?, espiritu.?, illusion.?, ilusion.?, labyrinth, laberinto, unknown, desconocid.*`),drama:n(`love.*, amor.*, heart.*, corazon.*, goodbye, adios, tears?, lagrima.?, llor.*, cry.*, sad.*, triste.*, alone, lonely, soledad, broken, rot[oa].?, memor.*, recuerdo.?, lost, perdid.*, farewell, sorry, perdon.*, dolor, pain, hurt.*, miss you, extran[oa]r?te?, without you, sin ti, forever, para siempre, again, letter, carta, remember, olvid.*, forget.*, last, ultim[oa].?, promise, promesa`)},ic={calma:n(`acoustic.*, acustic.*, piano version, unplugged, stripped, lofi.*, instrumental chill, slowed`),tension:n(`remix, sped up, speed up, extended mix`),combate:n(`hardstyle, nightcore, epic.*, metal version, rock version, phonk`),misterio:n(`slowed, reverb, super slowed, dark version`),drama:n(`orchestral.*, orquestal, piano.*, strings, ost, original soundtrack, soundtrack`)},ac=new Map(Object.entries({calma:`nujabes, joe hisaishi, idealism, men i trust, norah jones, jack johnson, lamp, mac demarco, khruangbin, ichiko aoba, mariya takeuchi, sade`,tension:`the prodigy, travis scott, kendrick lamar, eminem, imagine dragons, hans zimmer, muse, gorillaz, nf, canserbero, creepy nuts, twenty one pilots`,combate:`linkin park, metallica, rammstein, slipknot, skillet, system of a down, bring me the horizon, disturbed, three days grace, lisa, man with a mission, sim, one ok rock, kordhell, hiroyuki sawano, maximum the hormone, babymetal, avenged sevenfold, king gnu, ling tosite sigure, two steps from hell, pendulum`,misterio:`massive attack, portishead, billie eilish, the weeknd, depeche mode, crystal castles, tricky, radiohead, akira yamaoka, susumu hirasawa, chelsea wolfe, bohren & der club of gore, perturbator, kavinsky, eve`,drama:`adele, aimer, radwimps, lana del rey, yoasobi, lewis capaldi, sam smith, mitski, ludovico einaudi, yuki kajiura, hikaru utada, joji, cigarettes after sex, sin bandera, reik, camila, alejandro sanz, milet, evanescence`}).flatMap(([e,t])=>t.split(`, `).map(t=>[t,e]))),oc=[`combate`,`misterio`,`drama`,`tension`,`calma`],sc=(e,t)=>t.match(e)?.length??0;function cc({titulo:e,artista:t,album:n=``,generos:r=[]}){let i=Object.fromEntries(oc.map(e=>[e,0])),[,a,o]=/^(.*?)((?:\s[-–]\s|[([]).*)?$/s.exec(m(e))??[null,m(e),``],s=m(n);for(let e of oc){for(let t of r.map(m))t.match(nc[e])?.[0]&&(i[e]+=2);i[e]+=2*Math.min(2,sc(rc[e],a))+2*Math.min(1,sc(ic[e],`${o??``}`))+Math.min(1,sc(ic[e],s))}for(let e of m(t).split(/\s*,\s*/))ac.has(e)&&(i[ac.get(e)]+=3);let c=oc.reduce((e,t)=>i[t]>i[e]?t:e);return i[c]>=2?c:``}var lc={calma:[`drama`,`misterio`],tension:[`combate`,`misterio`],combate:[`tension`,`drama`],misterio:[`tension`,`calma`],drama:[`calma`,`misterio`]},uc=`user-library-read`,dc=`user-read-playback-state user-modify-playback-state playlist-read-private playlist-read-collaborative ${uc}`,el=2e3,tl=80,nl=864e5,rl=e=>R(e?.permisos).split(` `).includes(uc),il=e=>btoa(String.fromCharCode(...e)).replace(/\+/g,`-`).replace(/\//g,`_`).replace(/=+$/,``),al=e=>il(crypto.getRandomValues(new Uint8Array(e))),ol=e=>new Promise(t=>setTimeout(t,e)),sl=class{constructor({ajustes:e,cuentas:t=`https://accounts.spotify.com`,api:n=`https://api.spotify.com/v1`}){Object.assign(this,{ajustes:e,cuentas:t,api:n,renovando:null,leyendo:null})}get datos(){return this.ajustes.datos.spotify}guardar(e){return Object.assign(this.datos,e),this.ajustes.persistir(this.ajustes.datos)}async empezar({vuelta:e}){if(!this.datos.clientId)throw F(400,`Pon antes tu Client ID de Spotify`);let t=al(64),n=al(16),r=il(new Uint8Array(await crypto.subtle.digest(`SHA-256`,new TextEncoder().encode(t))));return await this.guardar({pendiente:{verificador:t,estado:n,vuelta:e}}),{url:`${this.cuentas}/authorize?${new URLSearchParams({client_id:this.datos.clientId,response_type:`code`,redirect_uri:e,scope:dc,state:n,code_challenge_method:`S256`,code_challenge:r})}`}}async terminar({code:e,state:t,error:n}){let r=this.datos.pendiente;if(n)throw F(400,n===`access_denied`?`No diste permiso a la app en Spotify.`:`Spotify respondió: ${n}`);if(!r||!e||t!==r.estado)throw F(400,`Esa vuelta de Spotify no corresponde a este intento. Pulsa Conectar otra vez.`);return await this.canjear({grant_type:`authorization_code`,code:e,redirect_uri:r.vuelta,code_verifier:r.verificador}),{conectado:!0}}async canjear(e){let t;try{t=await fetch(`${this.cuentas}/api/token`,{method:`POST`,headers:{"Content-Type":`application/x-www-form-urlencoded`},body:new URLSearchParams({client_id:this.datos.clientId,...e}).toString()})}catch{throw F(502,`Sin conexión con Spotify.`)}let n=await t.json().catch(()=>({}));if(!t.ok)throw n.error===`invalid_grant`&&await this.guardar({sesion:null,pendiente:null}),F(502,n.error===`invalid_grant`?`La sesión de Spotify caducó. Conéctala otra vez en Ajustes.`:`Spotify no aceptó la conexión. ${n.error_description??n.error??``}`);await this.guardar({pendiente:null,sesion:{acceso:n.access_token,refresh:n.refresh_token??this.datos.sesion?.refresh,permisos:n.scope??this.datos.sesion?.permisos??``,hasta:Date.now()+(n.expires_in-60)*1e3}})}async acceso(e){if(!this.datos.sesion)throw F(400,`Spotify no está conectado`);return(e||Date.now()>this.datos.sesion.hasta)&&await(this.renovando??=this.canjear({grant_type:`refresh_token`,refresh_token:this.datos.sesion.refresh}).finally(()=>{this.renovando=null})),this.datos.sesion.acceso}async desconectar(){return await this.guardar({sesion:null,pendiente:null,meGusta:{activo:this.datos.meGusta.activo,fecha:0,canciones:[],artistas:{}}}),{conectado:!1}}leerMeGusta(){return this.leyendo??=this.leer().finally(()=>{this.leyendo=null})}async leer(){if(!rl(this.datos.sesion))throw F(400,`Falta el permiso para leer tus Me gusta. Pulsa «Dar permiso» en Ajustes → Spotify.`);let e=new Map;for(let t=0;t<el;t+=50){let n=await this.pedir(`GET`,`/me/tracks?limit=50&offset=${t}`);for(let t of n?.items??[]){let n=t?.track??t?.item;/^spotify:track:\w+$/.test(n?.uri??``)&&e.set(n.uri,{uri:n.uri,titulo:R(n.name).slice(0,160),artista:(n.artists??[]).map(e=>e.name).join(`, `).slice(0,160),album:R(n.album?.name),ids:(n.artists??[]).map(e=>e.id).filter(Boolean).slice(0,3)})}if(!n?.next)break}let t=await this.generosDe([...new Set([...e.values()].flatMap(e=>e.ids))]),{canciones:n,artistas:r}=this.datos.meGusta,i=new Map(n.filter(e=>e.fijo).map(e=>[e.uri,e.tono])),a=[...e.values()].map(({uri:e,titulo:n,artista:a,album:o,ids:s})=>i.has(e)?{uri:e,titulo:n,artista:a,tono:i.get(e),fijo:!0}:{uri:e,titulo:n,artista:a,tono:r[m(a)]??cc({titulo:n,artista:a,album:o,generos:s.flatMap(e=>t.get(e)??[])})});return await this.guardar({meGusta:{...this.datos.meGusta,fecha:Date.now(),canciones:a}}),{leidas:a.length}}async generosDe(e){let t=new Map;try{for(let n=0;n<e.length;n+=50)for(let r of(await this.pedir(`GET`,`/artists?ids=${e.slice(n,n+50).join(`,`)}`))?.artists??[])r?.genres?.length&&t.set(r.id,r.genres)}catch{}return t}canciones({tono:e}){return{canciones:this.datos.meGusta.canciones.filter(t=>(t.tono||`sin`)===e).sort((e,t)=>e.artista.localeCompare(t.artista,`es`)||e.titulo.localeCompare(t.titulo,`es`)).map(({uri:e,titulo:t,artista:n,fijo:r})=>({uri:e,titulo:t,artista:n,fijo:!!r}))}}async mover({uri:e,artista:t,tono:n}){if(!(n in j))throw F(400,`Esa atmósfera no existe`);let{meGusta:r}=this.datos,i=R(t)&&m(t),a=r.canciones.map(t=>t.uri===e?{...t,tono:n,fijo:!0}:i&&!t.tono&&m(t.artista)===i?{...t,tono:n}:t);return await this.guardar({meGusta:{...r,canciones:a,artistas:i?{...r.artistas,[i]:n}:r.artistas}}),{movida:!0}}async pedir(e,t,n,r){let i=await this.acceso(r),a;try{a=await fetch(`${this.api}${t}`,{method:e,headers:{Authorization:`Bearer ${i}`,...n&&{"Content-Type":`application/json`}},body:n&&JSON.stringify(n)})}catch{throw F(502,`Sin conexión con Spotify.`)}if(a.status===401&&!r)return this.pedir(e,t,n,!0);let o=await a.json().catch(()=>null);if(a.ok)return o;let{message:s=``,reason:c=``}=o?.error??{};throw c===`PREMIUM_REQUIRED`||a.status===403&&/premium/i.test(s)?F(502,`Spotify solo deja controlar la música con una cuenta Premium.`):a.status===403&&/scope/i.test(s)?F(502,`A Spotify le falta un permiso. Vuelve a conectarlo en Ajustes → Spotify.`):a.status===404?F(502,`Abre Spotify en algún aparato y dale a reproducir una vez.`,{sinAparato:!0}):a.status===429?F(502,`Spotify pide ir más despacio. Prueba en un momento.`):F(502,`Spotify no pudo hacerlo. ${s}`)}async estado(){let e=await this.pedir(`GET`,`/me/player?additional_types=episode`);if(!e)return{activo:!1};let t=e.item;return{activo:!0,sonando:e.is_playing,titulo:t?.name??``,artista:t?.artists?.map(e=>e.name).join(`, `)??t?.show?.name??``,portada:(t?.album?.images??t?.images??[]).at(-1)?.url??``,aparato:e.device?.name??``,contexto:e.context?.uri??``}}async listas(){let e=[];for(let t=0;t<250;t+=50){let n=await this.pedir(`GET`,`/me/playlists?limit=50&offset=${t}`);if(e.push(...(n?.items??[]).filter(Boolean).map(e=>({uri:e.uri,nombre:e.name}))),!n?.next)break}return{listas:e}}async orden({accion:e}){let[t,n]={seguir:[`PUT`,`/me/player/play`],pausa:[`PUT`,`/me/player/pause`],siguiente:[`POST`,`/me/player/next`],anterior:[`POST`,`/me/player/previous`]}[e]??[];if(!t)throw F(400,`Esa orden no existe`);return await this.pedir(t,n),{hecho:!0}}musicaPara(e){let{listas:t,meGusta:n}=this.datos,r=n.activo?function(e,t){for(let n of[e,...lc[e]??[]]){let e=t.filter(e=>e.tono===n);if(e.length)return e}return[]}(e,n.canciones):[];if(r.length)return{nombre:`tus Me gusta`,suena:e=>r.some(t=>t.uri===e.item?.uri||t.uri===e.item?.linked_from?.uri),orden:()=>({uris:function(e){let t=[...e];for(let e=t.length-1;e>0;--e){let n=Math.floor(Math.random()*(e+1));[t[e],t[n]]=[t[n],t[e]]}return t}(r).slice(0,tl).map(e=>e.uri)})};let i=t[e];return i?{nombre:i.nombre,suena:e=>e.context?.uri===i.uri,orden:()=>({context_uri:i.uri})}:null}async ponerTono({tono:e,obligado:t}){let{meGusta:n}=this.datos;n.activo&&rl(this.datos.sesion)&&Date.now()-n.fecha>nl&&this.leerMeGusta().catch(()=>{});let r=this.musicaPara(e);if(!r||!t&&(this.datos.bloqueado||!this.datos.auto))return{cambio:!1};let i=await this.pedir(`GET`,`/me/player`);if(i?.is_playing&&r.suena(i)||!t&&i&&!i.is_playing)return{cambio:!1};let a=i?.device;if(!(a||=(await this.pedir(`GET`,`/me/player/devices`))?.devices?.find(e=>!e.is_restricted)))throw F(502,`Abre Spotify en algún aparato para que la app pueda poner música.`,{sinAparato:!0});let o=a.volume_percent,s=i?.is_playing&&a.supports_volume!==!1&&o>20,c=async e=>{await this.pedir(`PUT`,`/me/player/volume?volume_percent=${Math.round(o*e)}`).catch(()=>{})};if(s)for(let e of[.6,.25])await c(e),await ol(180);try{await this.pedir(`PUT`,`/me/player/play${a.id?`?device_id=${encodeURIComponent(a.id)}`:``}`,r.orden())}finally{if(s)for(let e of[.6,1])await ol(220),await c(e)}return{cambio:!0,nombre:r.nombre}}},cl={ia:{modo:`web`,proveedor:`gemini`,destinoWeb:`google-ia`,modelos:{claude:`claude-opus-5-6`,openai:``,gemini:``,ollama:``},claves:{claude:``,openai:``,gemini:``},masGemini:[],respaldo:!0,reservas:{gemini:[],openrouter:[]},aprender:!0,openaiUrl:an.openai.url,otrasBases:{},ollamaUrl:`http://localhost:11434`,ollamaContexto:32768,turnosVivos:10,comprimirCada:14,autoComprimir:!0,presupuesto:24e3},ui:{...e},nube:{repo:``,token:``,caduca:``,auto:!0},publicar:{repo:`Nuvi1425/omnirp`,token:``,caduca:``},spotify:{clientId:``,listas:{},auto:!0,bloqueado:!1,sesion:null,pendiente:null,meGusta:{activo:!1,fecha:0,canciones:[],artistas:{}}}},y=(e,t,n,r)=>e!==null&&e!==``&&Number.isFinite(Number(e))?Math.round(Math.min(n,Math.max(t,Number(e)))):r,T=(e,t,n)=>t.includes(e)?e:n,q=(e,t,n=300)=>typeof e==`string`?e.trim().slice(0,n):t,ll=8,ul=e=>[...new Set((Array.isArray(e)?e:String(e??``).split(/[\s,;]+/)).map(e=>String(e).trim()).filter(e=>/^[\w./:@-]{2,120}$/.test(e)))].slice(0,10),dl=e=>{let t=e.trim().replace(/^https?:\/\/github\.com\//i,``).replace(/\.git$|\/+$/g,``);if(t&&!/^[\w.-]+\/[\w.-]+$/.test(t))throw F(400,`Escribe el repositorio como usuario/nombre`);return t},eu=class{constructor(e=async()=>{}){this.persistir=e,this.datos=structuredClone(cl)}cargar(e){for(let[t,n]of Object.entries(e?.ia?.otrasBases??{}))this.datos.ia.otrasBases[t]={clave:q(n?.clave,``,500),modelo:q(n?.modelo,``,200)};this.datos.ia.masGemini=(Array.isArray(e?.ia?.masGemini)?e.ia.masGemini:[]).map(e=>({id:q(e?.id,``,40)||d(`k`),nombre:q(e?.nombre,``,40),clave:q(e?.clave,``,500)})).filter(e=>e.clave).slice(0,7);try{e&&this.mezclar(e)}catch(e){console.error(`Ajustes guardados con error: ${e.message}`)}let{sesion:t,pendiente:n,meGusta:r}=e?.spotify??{};return r&&Object.assign(this.datos.spotify.meGusta,{fecha:Number(r.fecha)||0,canciones:(Array.isArray(r.canciones)?r.canciones:[]).filter(e=>/^spotify:track:\w+$/.test(e?.uri??``)),artistas:{...r.artistas}}),Object.assign(this.datos.spotify,{sesion:t?.refresh?t:null,pendiente:n?.verificador?n:null}),this}cambiarBase(e){let t=this.datos.ia,[n,r]=[on(t.openaiUrl),on(e)];if(t.openaiUrl=e,n===r)return;let i=an[da(e)]?.inicio;i&&t.claves.openai.startsWith(i)&&!t.otrasBases[r]?.clave&&(t.otrasBases[r]={modelo:``,...t.otrasBases[r],clave:t.claves.openai},t.claves.openai=``),(t.claves.openai||t.modelos.openai)&&(t.otrasBases[n]={clave:t.claves.openai,modelo:t.modelos.openai});let{clave:a=``,modelo:o=``}=t.otrasBases[r]??{};delete t.otrasBases[r],t.claves.openai=a,t.modelos.openai=o}clavesDeGoogle({nuevaGemini:e,quitarGemini:t,claves:n}){let r=this.datos.ia;if(e){let t=q(e.clave,``,500);if(!t)throw F(400,`Pega la clave`);if(/\s/.test(t))throw F(400,`Pega las claves de una en una`);if(t===r.claves.gemini||r.masGemini.some(e=>e.clave===t))throw F(409,`Esa clave ya está puesta`);if(r.masGemini.length>=7)throw F(400,`Caben ${ll} claves`);r.claves.gemini?r.masGemini.push({id:d(`k`),nombre:q(e.nombre,``,40),clave:t}):r.claves.gemini=t}t&&(r.masGemini=r.masGemini.filter(e=>e.id!==t)),n?.gemini&&r.masGemini.some(e=>e.clave===r.claves.gemini)&&(r.masGemini=r.masGemini.filter(e=>e.clave!==r.claves.gemini)),!r.claves.gemini&&r.masGemini.length&&(r.claves.gemini=r.masGemini.shift().clave)}mezclar({ia:e={},ui:t={},nube:n={},publicar:r={},spotify:i={}}){let a=this.datos.ia;typeof e.openaiUrl==`string`&&this.cambiarBase(ln(e.openaiUrl)),a.modo=T(e.modo,[`web`,`api`],a.modo),a.proveedor=T(e.proveedor,Object.keys(rn),a.proveedor),a.destinoWeb=T(e.destinoWeb,Object.keys(nn),a.destinoWeb);for(let t of Object.keys(rn))a.modelos[t]=q(e.modelos?.[t],a.modelos[t],200);for(let t of Object.keys(a.claves))a.claves[t]=q(e.claves?.[t],a.claves[t],500);this.clavesDeGoogle(e),a.respaldo=T(e.respaldo,[!0,!1],a.respaldo),a.aprender=T(e.aprender,[!0,!1],a.aprender);for(let t of Object.keys(ri))if(e.reservas?.[t]!==void 0){let n=ul(e.reservas[t]);a.reservas[t]=n.join()===ri[t].join()?[]:n}if(a.ollamaContexto=y(e.ollamaContexto,2048,1048576,a.ollamaContexto),a.turnosVivos=y(e.turnosVivos,4,60,a.turnosVivos),a.comprimirCada=y(e.comprimirCada,4,100,a.comprimirCada),a.presupuesto=y(e.presupuesto,4e3,2e5,a.presupuesto),a.autoComprimir=T(e.autoComprimir,[!0,!1],a.autoComprimir),typeof e.ollamaUrl==`string`&&e.ollamaUrl.trim()){let t=URL.canParse(e.ollamaUrl.trim())?new URL(e.ollamaUrl.trim()):null;if(!t||!/^https?:$/.test(t.protocol))throw F(400,`La dirección de Ollama debe empezar por http:// o https://`);a.ollamaUrl=e.ollamaUrl.trim().replace(/\/+$/,``)}let o=this.datos.ui;o.opacidad=y(t.opacidad,25,100,o.opacidad),o.desenfoque=y(t.desenfoque,0,40,o.desenfoque),o.fondo=y(t.fondo,0,100,o.fondo),o.modo=T(t.modo,Object.keys(ce),o.modo),o.refraccion=T(t.refraccion,[!0,!1],o.refraccion),o.acrilico=T(t.acrilico,[!0,!1],o.acrilico),o.paleta=T(t.paleta,[...Object.keys(_),`propia`],o.paleta),typeof t.acento==`string`&&k.test(t.acento.toLowerCase())&&(o.acento=t.acento.toLowerCase());let s=this.datos.nube;typeof n.repo==`string`&&(s.repo=dl(n.repo)),this.claveDeGitHub(s,n),s.auto=T(n.auto,[!0,!1],s.auto);let c=this.datos.publicar;typeof r.repo==`string`&&(c.repo=dl(r.repo)),this.claveDeGitHub(c,r);let l=this.datos.spotify;if(typeof i.clientId==`string`){let e=i.clientId.trim();if(e&&!/^[0-9a-f]{32}$/i.test(e))throw F(400,`El Client ID de Spotify son 32 letras y números`);e!==l.clientId&&Object.assign(l,{clientId:e,sesion:null,pendiente:null})}if(l.auto=T(i.auto,[!0,!1],l.auto),l.bloqueado=T(i.bloqueado,[!0,!1],l.bloqueado),l.meGusta.activo=T(i.meGusta?.activo,[!0,!1],l.meGusta.activo),i.listas)for(let e of Object.keys(j)){let t=i.listas[e];t===null?delete l.listas[e]:/^spotify:(playlist|album):\w+$/.test(t?.uri??``)&&(l.listas[e]={uri:t.uri,nombre:q(t.nombre,``,200)})}}claveDeGitHub(e,{token:t,caduca:n}){let r=q(t,e.token,500);if(r!==e.token&&Object.assign(e,{token:r,caduca:``}),typeof n==`string`){if(n.trim()&&!oi(n))throw F(400,`Esa fecha no existe`);e.caduca=oi(n)}}async guardar(e){return this.mezclar(e??{}),await this.persistir(this.datos),this.publicos()}publicos(){let{ia:{claves:e,otrasBases:t,masGemini:n,...r},ui:i,nube:{token:a,...o},publicar:s,spotify:{sesion:c,pendiente:l,meGusta:u,...d}}=this.datos;return structuredClone({ia:{...r,masGemini:n.map(({id:e,nombre:t})=>({id:e,nombre:t})),reservas:Object.fromEntries(Object.keys(ri).map(e=>[e,sr(r,e)])),conOpenRouter:!!sn(this.datos.ia),configuradas:Object.fromEntries(Object.entries(e).map(([e,t])=>[e,!!t])),sinClave:na(r.openaiUrl)},ui:i,nube:{...o,conToken:!!a},publicar:{repo:s.repo,caduca:s.caduca,conToken:!!s.token},spotify:{...d,conectado:!!c,meGusta:{activo:u.activo,permiso:rl(c),fecha:u.fecha,total:u.canciones.length,cuentas:(e=>Object.fromEntries([...Object.keys(j),``].map(t=>[t||`sin`,e.filter(e=>(e.tono||``)===t).length])))(u.canciones)}}})}},tu={"Jujutsu-Kaisen/Mundo.md":`---
tipo: mundo
titulo: Jujutsu Kaisen
descripcion: Tokio de hoy. Las emociones negativas de la gente se pudren hasta tomar forma, y unos pocos hechiceros las exorcizan en secreto.
tono: Terror urbano, humor seco y combates con reglas claras
inspiracion: Jujutsu Kaisen, de Gege Akutami. Personaje, misión y secretos originales.
---

# Jujutsu Kaisen

Cada año desaparecen en Japón miles de personas sin explicación. La explicación existe: son las maldiciones, nacidas del miedo, el rencor y la vergüenza que la gente suelta sin darse cuenta. La mayoría de humanos no las ve.

Los hechiceros sí. Trabajan en pequeño, cobran por misión, mueren jóvenes y discuten mucho con sus jefes. Esta campaña ocurre en los márgenes: encargos menores que nadie más quiso, y lo que se esconde debajo de ellos.
`,"Jujutsu-Kaisen/gm_secretos/Giros/Lo que espera en el andén 4.md":`---
titulo: Lo que espera en el andén 4
tipo: giro
aliases:
  - El Que Espera
resumen: "La maldición es de primer grado y no ataca: hace que la gente espere hasta deshacerse."
afecta:
  - Estación Shirogane-Kita
condicion: Cuando el reloj oculto «La última llamada» se llene, o si Ren usa su técnica en el andén.
---

# Lo que espera en el andén 4

Nació de décadas de gente esperando a quien no llegó. Se llama a sí misma **El Que Espera**. Parece un pasajero sentado con la cara vuelta hacia el túnel.

- No persigue. Quien se sienta en el banco del andén deja de querer levantarse.
- Imita voces por megafonía y por teléfono, siempre las de alguien a quien echas de menos.
- **Punto débil**: no soporta que nadie se despida. Una despedida sincera le arranca un trozo; cerrar una espera de verdad la abre en canal.
- Los cinco desaparecidos siguen en el tren, vivos, cada vez más transparentes.
`,"Jujutsu-Kaisen/gm_secretos/Planes/El trato de Mako.md":`---
titulo: El trato de Mako
tipo: plan
resumen: "Mako pactó con la maldición: le lleva hechiceros a cambio de oír a su hermano."
afecta:
  - Mako Tachibana
  - Estación Shirogane-Kita
condicion: Si Ren revisa el móvil de Mako, si descubre que el velo no deja salir, o si ella ve a Ren a punto de morir.
---

# El trato de Mako

Haru, el hermano pequeño de [[Mako Tachibana]], fue el primero en desaparecer en la estación. Mako hizo un voto con lo que hay abajo: **cada vez que lleve a alguien con energía maldita, Haru contestará al teléfono**.

- Ha cambiado las condiciones de [[El velo]]: se puede entrar, no salir.
- Rebajó el grado de la misión en el parte. No es de tercer grado.
- No odia a Ren. Está rota y ha empezado a dudar de que la voz sea Haru.

Pistas que puede dejar caer: contesta a deshora, evita bajar, sabe cosas de la estación que no vienen en el informe.
`,"Jujutsu-Kaisen/gm_secretos/Secretos/La grabación de Kisaragi.md":`---
titulo: La grabación de Kisaragi
tipo: secreto
resumen: La técnica de Ren guarda un sonido que alguien del Alto mando quiere borrar.
afecta:
  - Alto mando
  - Satoru Gojo
condicion: Si Ren gasta toda su Energía de golpe, o si Gojo decide contárselo.
---

# La grabación de Kisaragi

El día que murió su maestra, la técnica de Ren se tragó el último sonido de la sala. Él cree que fue un grito. Es una voz tranquila dando la orden de matarla: la de un miembro del [[Alto mando]].

[[Satoru Gojo]] lo sospecha y por eso lo mantiene en activo y a la vista. Quien dio la orden también lo sospecha, y por eso a Ren le tocan misiones mal clasificadas.
`,"Jujutsu-Kaisen/lore_publico/Facciones/Alto mando.md":`---
titulo: Alto mando
tipo: faccion
aliases:
  - los de arriba
  - los superiores
resumen: Los ancianos que dirigen el mundo de la hechicería desde detrás de un biombo.
---

# Alto mando

Un consejo de hechiceros veteranos que decide misiones, ascensos y ejecuciones. Nunca enseñan la cara.

Les importa el orden y su propia silla, por ese orden solo de palabra. Un encargo mal clasificado puede ser un descuido suyo o un mensaje.
`,"Jujutsu-Kaisen/lore_publico/Facciones/Las tres familias.md":`---
titulo: Las tres familias
tipo: faccion
aliases:
  - Zenin
  - Kamo
  - los clanes
resumen: "Gojo, Zenin y Kamo: linajes que guardan técnicas heredadas y rencores antiguos."
---

# Las tres familias

Los clanes Gojo, Zenin y Kamo acumulan técnicas, dinero y enemigos desde hace siglos. Quien nace sin talento en una de ellas lo paga caro.

Para alguien sin apellido como Ren, son puertas cerradas y, a veces, un cliente que paga bien por el silencio.
`,"Jujutsu-Kaisen/lore_publico/Lugares/Escuela de Hechicería de Tokio.md":`---
titulo: Escuela de Hechicería de Tokio
tipo: lugar
aliases:
  - la Escuela
  - Escuela de Tokio
resumen: Templos en un monte a las afueras; escuela, cuartel y morgue a la vez.
---

# Escuela de Hechicería de Tokio

Para el vecindario es un colegio religioso. Entre los templos se forman hechiceros, se reparten las misiones y se guardan objetos malditos bajo sellos que cambian de sitio cada día.

Quien se gradúa sigue pasando por allí a cobrar, curarse y quejarse. [[Satoru Gojo]] da clase cuando se acuerda.
`,"Jujutsu-Kaisen/lore_publico/Lugares/Estación Shirogane-Kita.md":`---
titulo: Estación Shirogane-Kita
tipo: lugar
aliases:
  - Shirogane-Kita
  - la estación
claves:
  - andén
  - andenes
resumen: Estación de metro cerrada en 1996. Los trenes pasan sin parar; alguien sigue esperando.
---

# Estación Shirogane-Kita

Se cerró tras un accidente del que no hay informe público. Tres niveles: vestíbulo con torniquetes, un pasillo de azulejo verde y un solo andén, el 4, aunque nunca hubo un 1, un 2 ni un 3.

En los últimos dos meses han desaparecido aquí cinco personas. Los móviles de las cinco siguen recibiendo llamadas, y alguien descuelga.
`,"Jujutsu-Kaisen/lore_publico/Personajes/Mako Tachibana.md":`---
titulo: Mako Tachibana
tipo: personaje
aliases:
  - Mako
  - Tachibana
resumen: Auxiliar de campo. Conduce, levanta el velo y trae café.
---

# Mako Tachibana

Veintiocho años, abrigo gris, ojeras de no dormir. Lleva las misiones menores del norte de la ciudad: conduce, levanta [[El velo]] y rellena los partes.

Trata a Ren con una amabilidad algo cansada. Tiene la costumbre de mirar el móvil cuando pasa un tren. Habla poco de su familia.
`,"Jujutsu-Kaisen/lore_publico/Personajes/Satoru Gojo.md":`---
titulo: Satoru Gojo
tipo: personaje
aliases:
  - Gojo
resumen: El hechicero más fuerte vivo. Lo sabe, y no se calla.
---

# Satoru Gojo

Alto, pelo blanco, ojos siempre tapados. Su técnica pone un infinito entre él y lo que quiera tocarlo.

Bromista hasta la irritación y muy en serio cuando importa. Desprecia al [[Alto mando]] y apuesta por la gente joven. Fue quien recomendó a Ren Kisaragi para seguir en activo, sin explicarle por qué.
`,"Jujutsu-Kaisen/lore_publico/Reglas/El velo.md":`---
titulo: El velo
tipo: regla
aliases:
  - velo
  - cortina
resumen: Una barrera oscura que tapa la misión a ojos de la gente corriente.
---

# El velo

Antes de una misión, un auxiliar levanta un velo: una cúpula de noche que cae sobre la zona. Los de fuera ni ven ni recuerdan bien lo que hay dentro.

Un velo se hace con condiciones. El normal deja entrar y salir a los hechiceros. Si alguien cambia las condiciones, puede volverse una jaula.
`,"Jujutsu-Kaisen/lore_publico/Reglas/Energía maldita.md":`---
titulo: Energía maldita
tipo: regla
aliases:
  - energía negativa
resumen: La fuerza que nace de las emociones negativas; alimenta maldiciones y hechiceros.
siempre: true
---

# Energía maldita

Todo el mundo la genera al sentir miedo, rabia o vergüenza. Quien no sabe controlarla la va perdiendo, y esa fuga acumulada da vida a las maldiciones.

- Un hechicero la contiene y la usa: para reforzar el cuerpo, cargar un arma o encender su técnica.
- Una maldición solo muere de verdad si se la golpea con energía maldita.
- Gastar sin medida deja al hechicero mareado, lento y sin defensa. Recuperarla lleva descanso, no fuerza de voluntad.
- Las emociones muy intensas dan potencia y quitan precisión.
`,"Jujutsu-Kaisen/lore_publico/Reglas/Expansión de dominio.md":`---
titulo: Expansión de dominio
tipo: regla
aliases:
  - dominio
  - expansión del dominio
resumen: Encerrar al rival en un paisaje propio donde tu técnica siempre acierta.
---

# Expansión de dominio

El hechicero o la maldición levanta una barrera y pinta dentro su mundo interior. Allí su técnica acierta siempre.

Cuesta muchísima energía y casi nadie de grado bajo lo consigue. Se resiste con otro dominio, con técnicas defensivas simples o saliendo antes de que la barrera se cierre. Tras usarla, la técnica queda agotada un rato.
`,"Jujutsu-Kaisen/lore_publico/Reglas/Técnicas y grados.md":`---
titulo: Técnicas y grados
tipo: regla
aliases:
  - técnica innata
  - grado especial
resumen: Cada hechicero nace con una técnica o sin ella, y su grado mide qué puede cazar.
siempre: true
---

# Técnicas y grados

La **técnica innata** está grabada en el cuerpo al nacer. No se elige ni se cambia; se entiende mejor con los años.

Hechiceros y maldiciones se miden por **grados**: del cuarto, el más bajo, al primero, y por encima el especial. La norma es mandar a un hechicero contra una maldición de su grado o inferior. La norma se incumple a menudo.

Explicarle tu técnica al rival la hace más fuerte: revelar la carta es un sacrificio, y los sacrificios pesan.
`,"Jujutsu-Kaisen/lore_publico/Reglas/Votos vinculantes.md":`---
titulo: Votos vinculantes
tipo: regla
aliases:
  - voto vinculante
  - pacto
claves:
  - voto
  - votos
resumen: "Promesas que la energía maldita hace cumplir: renuncias a algo y ganas algo."
---

# Votos vinculantes

Un trato sellado con energía maldita, con otro o con uno mismo. Se renuncia a algo real y se recibe algo de peso parecido.

Romper un voto contigo mismo te quita lo ganado. Romper el que hiciste con otro trae un castigo que nadie sabe predecir. También se puede pactar con una maldición, si es lo bastante lista para hablar.
`,"Jujutsu-Kaisen/sesiones/El-andén-que-falta/Campaña.md":`---
tipo: campaña
titulo: El andén que falta
rol: jugador
mecanicas:
  voces: true
  relojes: true
  atmosfera: true
  dado: true
  sugerencias: true
personajes:
  - nombre: Ren Kisaragi
    concepto: Hechicero de tercer grado, 21 años, sin apellido que lo proteja y con una técnica que nadie sabe clasificar
    personalidad: Observador y seco. Bromea cuando tiene miedo. No soporta dejar a nadie atrás, aunque diga que es por el dinero.
    trasfondo: Lo formó una hechicera independiente, Aoi Kisaragi, que le dio su apellido y murió en una misión que oficialmente no existió. Desde entonces acepta los encargos que nadie quiere.
    voces:
      - nombre: Lógica
        caracter: Fría y ordenada. Cuenta salidas, distancias y mentiras.
      - nombre: Instinto
        caracter: Frases cortas, de animal. Avisa antes de saber de qué.
      - nombre: Orgullo
        caracter: Teatral y burlón. Quiere que lo miren.
      - nombre: Duelo
        caracter: Habla con la voz de su maestra. Tierno, y peligroso por eso.
---

# El andén que falta

Un encargo menor: comprobar una estación de metro cerrada donde han desaparecido cinco personas. El parte dice tercer grado, sin riesgo especial, una noche de trabajo. Empieza como investigación, crece hacia el terror y puede acabar en la guerra interna de los hechiceros. Tono: terror contenido, silencios, consecuencias reales; el humor viene de los personajes.
`,"Jujutsu-Kaisen/sesiones/El-andén-que-falta/Rama - Principal.md":`---
tipo: rama
id: rmy23rl0d182j
nombre: Principal
creada: 2026-12-24T21:57:47.677Z
---

# El andén que falta

<!-- turno {"id":"tmy23rl0c2r5h","de":"ia","fecha":"2026-12-24T21:57:47.675Z","voz":"Narrador","punto":"Antes de entrar"} -->
**▸ Narrador**

La persiana de la estación sube con un quejido que se oye en toda la calle. Detrás no hay nada especial: un vestíbulo, seis torniquetes, un plano de metro con el color comido por los años. Huele a agua vieja y a monedas.

Mako Tachibana se queda en el umbral, con el paraguas chorreando. Ha levantado el velo hace un minuto y la lluvia ya suena lejana, como si cayera en otra ciudad.

—Tercer grado, según el parte. Entras, miras, limpias lo que haya y te invito a un ramen —dice. Mira el móvil, lo guarda, lo vuelve a mirar—. Yo te espero aquí. Alguien tiene que cuidar del coche.

Al fondo, pasados los torniquetes, un teléfono público empieza a sonar. El cable está cortado: lo ves colgar desde aquí, balanceándose un poco con cada timbrazo.

<!-- hud {"estado":{"personajes":[{"nombre":"Ren Kisaragi","stats":[{"nombre":"Vida","valor":11,"max":12},{"nombre":"Energía maldita","valor":9,"max":12},{"nombre":"Voluntad","valor":8,"max":10}],"habilidades":[{"nombre":"Eco Prestado","texto":"Oye el último sonido fuerte que se tragó un lugar y puede devolverlo como un golpe. Cuesta de 1 a 3 de Energía maldita y le deja un pitido en los oídos."},{"nombre":"Refuerzo corporal","texto":"Reparte energía por el cuerpo para golpear o aguantar. Cuesta 1 de Energía maldita por escena."},{"nombre":"Leer residuos","texto":"Distingue rastros recientes de energía maldita y a quién se parecen."}],"inventario":["Diapasón maldito de plata","Tres talismanes de sellado","Linterna","Móvil al 40 %","Informe de la misión"],"estados":[{"nombre":"Falta de sueño","tipo":"fisico","efecto":"Le cuesta concentrarse en tareas largas","mod":-1}]}],"relojes":[{"nombre":"El velo se cierra","segmentos":6,"lleno":1,"descripcion":"Si se llena, nadie sale de la estación por donde entró","oculto":false},{"nombre":"La última llamada","segmentos":8,"lleno":1,"descripcion":"Si se llena, el tren llega y El Que Espera se muestra entero","oculto":true}],"escena":{"lugar":"Shirogane-Kita, vestíbulo","momento":"23:40, lluvia"},"tono":"calma","codex":[],"revelados":[],"notas":[]}} -->

<!-- turno {"id":"tmy23rl0hqfoj","de":"yo","fecha":"2026-12-24T21:57:47.681Z","voz":"Ren Kisaragi","intencion":"investigar"} -->
**▸ Ren Kisaragi · Investigar**

Le hago un gesto a Mako para que no se mueva y me acerco al teléfono despacio, sin cruzar todavía los torniquetes. Antes de tocar nada, saco el diapasón y busco residuos: quiero saber si esto lleva sonando mucho tiempo o empezó al entrar yo.

<!-- turno {"id":"tmy23rl1l6l5l","de":"ia","fecha":"2026-12-24T21:57:47.721Z","voz":"Narrador"} -->
**▸ Narrador**

El diapasón vibra antes de que llegues a golpearlo. Eso no suele pasar.

Los residuos están por todas partes, pero no son de una pelea: son suaves, alisados, como el brazo de un sillón que alguien ha acariciado durante años. Rodean el teléfono, bajan por la escalera y se pierden hacia el andén. Hay otros más frescos, de esta semana, y esos no bajan. Van de la puerta al teléfono y del teléfono a la puerta. Muchas veces.

El timbre se corta. El auricular sigue colgado en su sitio y aun así lo oyes, pequeño y nítido, pegado a tu oreja:

—¿Ren? ¿Ya vienes? Llevo un rato esperando.

Es la voz de Aoi, con el mismo tono que usaba para reñirte por llegar tarde a cenar. A tu espalda, Mako ha dejado caer el paraguas.

—¿Qué…? —Traga saliva—. ¿Qué te ha dicho?

No ha preguntado si has oído algo. Ha preguntado qué.

<!-- hud {"cambios":[{"clase":"baja","texto":"Energía maldita −1"},{"clase":"baja","texto":"Voluntad −1"},{"clase":"baja","texto":"Tocado por la voz"},{"clase":"reloj","texto":"El velo se cierra 2/6"},{"clase":"lore","texto":"Codex: El teléfono del vestíbulo"}],"voces":[{"voz":"Lógica","texto":"El cable está cortado y alguien ha venido aquí muchas veces esta semana. Solo una persona tiene las llaves."},{"voz":"Instinto","texto":"Abajo. Quieto. Nos huele."},{"voz":"Duelo","texto":"Era ella, Ren. Contéstale. ¿Qué te cuesta contestarle?"}],"sugerencias":["Preguntarle a Mako cuántas veces ha estado aquí esta semana","Descolgar el auricular y no decir nada","Bajar por la escalera siguiendo los residuos antiguos"],"tirada":{"motivo":"Resistir el impulso de contestar a la voz","dificultad":13},"estado":{"personajes":[{"nombre":"Ren Kisaragi","stats":[{"nombre":"Vida","valor":11,"max":12},{"nombre":"Energía maldita","valor":8,"max":12},{"nombre":"Voluntad","valor":7,"max":10}],"habilidades":[{"nombre":"Eco Prestado","texto":"Oye el último sonido fuerte que se tragó un lugar y puede devolverlo como un golpe. Cuesta de 1 a 3 de Energía maldita y le deja un pitido en los oídos."},{"nombre":"Refuerzo corporal","texto":"Reparte energía por el cuerpo para golpear o aguantar. Cuesta 1 de Energía maldita por escena."},{"nombre":"Leer residuos","texto":"Distingue rastros recientes de energía maldita y a quién se parecen."}],"inventario":["Diapasón maldito de plata","Tres talismanes de sellado","Linterna","Móvil al 40 %","Informe de la misión"],"estados":[{"nombre":"Falta de sueño","tipo":"fisico","efecto":"Le cuesta concentrarse en tareas largas","mod":-1},{"nombre":"Tocado por la voz","tipo":"mental","efecto":"Le cuesta desconfiar de lo que suene a Aoi","mod":-1}]}],"relojes":[{"nombre":"El velo se cierra","segmentos":6,"lleno":2,"descripcion":"Si se llena, nadie sale de la estación por donde entró","oculto":false},{"nombre":"La última llamada","segmentos":8,"lleno":2,"descripcion":"Si se llena, el tren llega y El Que Espera se muestra entero","oculto":true}],"escena":{"lugar":"Shirogane-Kita, junto al teléfono","momento":"23:47, lluvia lejana"},"tono":"misterio","codex":[{"titulo":"El teléfono del vestíbulo","texto":"Suena con el cable cortado y habla con la voz de alguien a quien echas de menos. A Ren le ha hablado como Aoi, su maestra muerta."}],"revelados":[],"notas":["Los residuos frescos son de Mako, que baja a oír a Haru. Si Ren la presiona con calma, se derrumba pronto; si la amenaza, miente."]}} -->
`};async function nu(e){for(let[t,n]of Object.entries(tu))await e.modificar(t,e=>e===void 0?n:void 0,{motivo:`ejemplo`})}var J=e=>oe(e)&&(e===`_Memoria_IA.md`||e.includes(`/`)&&!/^[._]/.test(e)),ru=(e,t)=>e.length===t.length&&e.every((e,n)=>e===t[n]),iu=(e,t)=>t.length<=e.length&&t.every((t,n)=>t===e[n]),au=(e,t)=>JSON.stringify(e)===JSON.stringify(t);function ou(e,t,n){return!e||!t?e??t:au(e,t)?e:n&&au(e,n)?t:n&&au(t,n)?e:(t.editado||``)>(e.editado||``)?t:e}function su(e,t,n,r,i){if(t===n)return{archivos:[[e,t]],avisos:[]};if(r!=null&&t===r)return{archivos:[[e,n]],avisos:[]};if(r!=null&&n===r)return{archivos:[[e,t]],avisos:[]};if(e===`_Memoria_IA.md`)return{archivos:[[e,function(e,t,n){let r=e=>String(e??``).replace(/\r\n?/g,`
`).split(`
`),[i,a,o]=[r(e),r(t),new Set(r(n))],[s,c]=[new Set(i),new Set(a)],l=a.filter(e=>!e.trim()||s.has(e)||!o.has(e)),u=-1;for(let e of i){let t=l.indexOf(e,0);if(e.trim()&&t>=0)u=t;else if(!(!e.trim()||c.has(e)||o.has(e))){for(u+=1;u>0&&u<l.length&&/^#/.test(l[u-1])&&!l[u].trim();)u+=1;l.splice(u,0,e)}}return l.join(`
`)}(t,n,r)]],avisos:[]};let[a,o]=[B(t).datos,B(n).datos];if(a.tipo===`rama`&&o.tipo===`rama`)return function(e,t,n,r,i){let[a,o,s]=[N(t),N(n),r==null?null:N(r)],c=e=>e.turnos.map(e=>e.id),[l,u,f]=[c(a),c(o),s&&c(s)],p,m=!1;ru(l,u)||f&&ru(u,f)||iu(l,u)?p=l:f&&ru(l,f)||iu(u,l)?p=u:(p=u,m=!0);let h=(e,t)=>e?.turnos.find(e=>e.id===t),g=p.map(e=>ou(h(a,e),h(o,e),h(s,e))),_=new Set(p),v=[...new Set([...o.memorias,...a.memorias].map(e=>e.id))].map(e=>ou(a.memorias.find(t=>t.id===e),o.memorias.find(t=>t.id===e),s?.memorias.find(t=>t.id===e))).filter(e=>_.has(e.hasta)),G=ou(a.datos,o.datos,s?.datos),b=[[e,M({datos:G,prologo:ou(a.prologo,o.prologo,s?.prologo),turnos:g,memorias:v})]],H=[];if(m){let t=0;for(;l[t]&&l[t]===u[t];)t+=1;let n=`${a.datos.nombre??`Rama`} · ${i}`,r=e.slice(0,e.lastIndexOf(`/`));b.push([`${r}/${C(`Rama - ${n}`)}.md`,M({datos:{...a.datos,id:d(`r`),nombre:n,origen:{rama:a.datos.id,nombre:a.datos.nombre,turno:l[t-1]??``}},prologo:`# ${n}`,turnos:a.turnos,memorias:a.memorias})]),H.push(`Jugaste en dos sitios desde el mismo punto. Lo de aquí se guardó como otra rama: «${n}».`)}return{archivos:b,avisos:H}}(e,t,n,r,i);if(a.tipo===`retrato`&&o.tipo===`retrato`)return{archivos:[[e,String(o.fecha??``)>String(a.fecha??``)?n:t]],avisos:[]};let s=`${e.replace(/\.md$/i,``)} (otra versión ${i}).md`;return{archivos:[[e,t],[s,n]],avisos:[`«${e.split(`/`).pop()}» cambió en los dos sitios: se guardaron las dos versiones.`]}}var cu=new TextEncoder;async function lu(e){let t=typeof e==`string`?cu.encode(e):e,n=cu.encode(`blob ${t.length}\0`),r=new Uint8Array(n.length+t.length);return r.set(n),r.set(t,n.length),[...new Uint8Array(await crypto.subtle.digest(`SHA-1`,r))].map(e=>e.toString(16).padStart(2,`0`)).join(``)}async function uu({api:e,token:t,sinRed:n},r,i,a){let o;try{o=await fetch(`${e}${i}`,{method:r,cache:`no-store`,headers:{Authorization:`Bearer ${t}`,Accept:`application/vnd.github+json`,"X-GitHub-Api-Version":`2022-11-28`,...a&&{"Content-Type":`application/json`}},body:a&&JSON.stringify(a)})}catch{throw F(502,n,{sinRed:!0})}if(o.ok)return o.status===204?null:o.json();let s=(await o.json().catch(()=>({}))).message??``,c=o.status===401?`GitHub rechazó el token. Puede haber caducado: crea otro y ponlo en Ajustes.`:o.status===403?`GitHub no deja hacerlo. Revisa que el token tenga permiso «Contents: Read and write» en ese repositorio. ${s}`:o.status===404?`No encuentro ese repositorio, o el token no tiene acceso a él.`:`GitHub respondió con un error (${o.status}). ${s}`;throw F(502,c,{github:o.status})}var du=class{constructor({almacen:e,ajustes:t,kv:n,aparato:r=`PC`,api:i=`https://api.github.com`}){Object.assign(this,{almacen:e,ajustes:t,kv:n,aparato:r,api:i,enCurso:null})}pedir(e,t,n){return uu({api:this.api,token:this.ajustes.datos.nube.token,sinRed:`Sin conexión con GitHub: se sincronizará más tarde.`},e,t,n)}sincronizar(){return this.enCurso??=this.hacer().finally(()=>{this.enCurso=null})}async hacer(){let{repo:e,token:t}=this.ajustes.datos.nube;if(!e||!t)throw F(400,`Falta el repositorio o el token de GitHub. Ponlos en Ajustes → Sincronización.`);let n=await this.pedir(`GET`,`/repos/${e}`);if(!n.private)throw F(400,`Ese repositorio es público: tus partidas y secretos quedarían a la vista de cualquiera. Usa uno privado.`);let r=n.default_branch||`main`,i={bajados:0,subidos:0,avisos:[]};for(let t=0;t<5;t+=1){if(await this.pasada(e,r,i))return{...i,avisos:[...new Set(i.avisos)],fecha:Date.now()};await new Promise(e=>setTimeout(e,300*(t+1)))}throw F(502,`Otro aparato está sincronizando ahora mismo. Vuelve a intentarlo en un momento.`)}async cabeza(e,t){try{let{object:{sha:n}}=await this.pedir(`GET`,`/repos/${e}/git/ref/heads/${t}`);return n}catch(n){if(n.github!==409&&n.github!==404)throw n;return await this.pedir(`PUT`,`/repos/${e}/contents/LEEME.txt`,{message:`OmniRP: primer archivo`,content:btoa(`Aqui guarda OmniRP-Studio tus mundos y partidas. No hace falta tocar nada.
`)}),(await this.pedir(`GET`,`/repos/${e}/git/ref/heads/${t}`)).object.sha}}async bajar(e,t){return(e=>new TextDecoder().decode(Uint8Array.from(atob(e.replace(/\s/g,``)),e=>e.charCodeAt(0))))((await this.pedir(`GET`,`/repos/${e}/git/blobs/${t}`)).content)}async pasada(e,t,n){let r=await this.kv.leer(`nube`),i=r?.repo===e?{...r.base}:{},a=await this.cabeza(e,t),o=await this.pedir(`GET`,`/repos/${e}/git/commits/${a}`),s=await this.pedir(`GET`,`/repos/${e}/git/trees/${o.tree.sha}?recursive=1`);if(s.truncated)throw F(502,`El repositorio tiene demasiados archivos para sincronizarlo.`);let c=new Map(s.tree.filter(e=>e.type===`blob`&&J(e.path)).map(e=>[e.path,e.sha])),l=new Map;for(let e of this.almacen.rutas())if(J(e)){let t=this.almacen.leer(e);l.set(e,{texto:t,sha:await lu(t)})}let u=new Date,d=e=>String(e).padStart(2,`0`),f=`${this.aparato} ${d(u.getDate())}-${d(u.getMonth()+1)} ${d(u.getHours())}.${d(u.getMinutes())}`,p=new Map;for(let t of new Set([...c.keys(),...l.keys(),...Object.keys(i)])){let[r,a,o]=[l.get(t),c.get(t),i[t]];if(r?.sha===a)a?i[t]=a:delete i[t];else if(r?.sha===o)a?await this.poner(t,r?.texto,await this.bajar(e,a))&&(i[t]=a,n.bajados+=1):(await this.almacen.borrar(t,{motivo:`nube`}),delete i[t],n.bajados+=1);else if(a===o)p.set(t,r?.texto??null);else if(!r)await this.poner(t,void 0,await this.bajar(e,a))&&(i[t]=a,n.bajados+=1);else if(!a)p.set(t,r.texto);else{let s=await this.bajar(e,a),c=o?await this.bajar(e,o).catch(()=>null):null,{archivos:l,avisos:u}=su(t,r.texto,s,c,f),[[,d],...m]=l;if(!await this.poner(t,r.texto,d))continue;for(let[e,t]of m)await this.almacen.modificar(e,()=>t,{motivo:`nube`}),p.set(e,t);i[t]=a,n.bajados+=1,n.avisos.push(...u),d!==s&&p.set(t,d)}}if(await this.kv.escribir(`nube`,{repo:e,base:i,fecha:Date.now()}),!p.size)return!0;let m=[...p].filter(([e,t])=>t!==null||c.has(e)).map(([e,t])=>({path:e,mode:`100644`,type:`blob`,...t===null?{sha:null}:{content:t}})),h=await this.pedir(`POST`,`/repos/${e}/git/trees`,{base_tree:o.tree.sha,tree:m}),g=await this.pedir(`POST`,`/repos/${e}/git/commits`,{message:`OmniRP (${this.aparato}): ${m.length===1?`1 archivo`:`${m.length} archivos`}`,tree:h.sha,parents:[a]});try{await this.pedir(`PATCH`,`/repos/${e}/git/refs/heads/${t}`,{sha:g.sha,force:!1})}catch(e){if(e.github===422||e.github===409)return!1;throw e}for(let[e,t]of p)t===null?delete i[e]:i[e]=await lu(t);return n.subidos+=m.length,await this.kv.escribir(`nube`,{repo:e,base:i,fecha:Date.now()}),!0}async poner(e,t,n){let r=!1;return await this.almacen.modificar(e,e=>{if(e===t)return r=!0,n},{motivo:`nube`}),r}},ed=700,td=4500,nd=e=>(e.match(/[\p{L}\p{N}]+/gu)??[]).length,rd=e=>e.replace(/[.*+?^${}()|[\]\\]/g,`\\$&`),id=RegExp(`^\\s*\\[(?:${Object.values(t).join(`|`)}|d20)[^\\]\\n]*\\]\\s*`,`i`),ad=/(?:^|\n)[ \t]*(```|~~~)[ \t]*(?:omni|json)\b[\s\S]*?(?:\n[ \t]*\1|$)/gi,od=/\(\(+[\s\S]*?\)\)+|[([]\s*(?:ooc|fdp|fuera de personaje)\b[^)\]]*[)\]]/gi,sd=/\s*[([][^()[\]\n]*\b\d*d\d{1,3}\b[^()[\]\n]*[)\]]/gi,cd=/^[\s>*_`#[(•-]*(?:🎲(?=[^\n]*\d)|(?:\d*d\d{1,3}|tiradas?|dados?|dificultad|cd|dc|resultado|hud|stats?|modificador)\b[^\n:=]{0,40}[:=](?=[^\n.]{0,16}\d))[^\n]{0,160}$/iu;function ld(e,t=[]){let n=t.length?RegExp(`(?:${t.map(rd).join(`|`)})\\s*[:=]?\\s*[+\\-−]?\\d+(?:\\s*\\/\\s*\\d+)?`,`giu`):null,r=e=>{if(cd.test(e))return!0;if(!n||!/\d/.test(e))return!1;let t=e.replace(n,``);return t!==e&&!/[\p{L}\p{N}]/u.test(t)};return sf(String(e??``).replace(/\r\n?/g,`
`).replace(ad,`
`).replace(/(?:<|&lt;)!--[\s\S]*?(?:--(?:>|&gt;)|$)/g,``)).replace(id,``).replace(od,``).replace(sd,``).split(`
`).filter(e=>!r(e)).join(`
`).replace(/\[([^\][\n]{2,60})\](?!\()/g,`$1`).replace(/^#{1,6}[ \t]+/gm,`### `).replace(/[ \t]+([,.;:!?…])/g,`$1`).replace(/[ \t]{2,}/g,` `).replace(/[ \t]+$/gm,``).replace(/\n{3,}/g,`

`).trim()}function ud(e,t){return e.split(/\n{2,}/).map(e=>{let n=e.trim();return!n||/^(?:[>#\-*]|\d+\.)\s/.test(n)?n:(t===`hablar`&&!/[—–«»“”"]/.test(n)&&(n=`—${n}`),n=n.replace(/^([—–¿¡«“"*_\s]*)(\p{Ll})/u,(e,t,n)=>t+n.toUpperCase()),/[\p{L}\p{N}]$/u.test(n)?`${n}.`:n)}).filter(Boolean).join(`

`)}function dd(e,{voces:t=!1}={}){let n=[],r=null,i=``,a=``,o=!1,s=()=>{r={lugar:i,momento:a,trozos:[],palabras:0},n.push(r)};for(let[n,c]of e.entries()){let l=c.hud?.estado,u=i;l&&(i=l.escena?.lugar||i,a=l.escena?.momento||a);let d=ot(e,n);if(d){let e=ld(d,[...new Set((l?.personajes??[]).flatMap(e=>(e.stats??[]).map(e=>e.nombre)))].filter(Boolean)),n=c.de===`yo`?ud(e,c.intencion):e;if(n){let e=!!u&&m(u)!==m(i);if(!r||o&&r.palabras>=ed/3||e&&r.palabras>=ed||r.palabras>=td?s():e&&r.trozos.push(`* * *`),o=!1,r.lugar||Object.assign(r,{lugar:i,momento:a}),r.trozos.push(n),r.palabras+=nd(n),t)for(let e of c.hud?.voces??[])r.trozos.push(`*${e.voz}: ${ld(e.texto).replace(/\*/g,``)}*`)}}c.punto&&(o=!0)}return n.map((e,t)=>{let r=t>0&&m(n[t-1].lugar)===m(e.lugar),i=e.lugar&&!r?e.lugar:[e.momento,e.lugar].filter(Boolean)[0]??``;return{numero:t+1,titulo:i,texto:e.trozos.join(`

`),palabras:e.palabras}})}var Y=e=>String(e).replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]),X=e=>Y(e.replace(/&lt;/g,`<`).replace(/&gt;/g,`>`).replace(/&amp;/g,`&`)).replace(/!?\[([^\]\n]*)\]\([^)\n]*\)/g,`$1`).replace(/`+([^`\n]+)`+/g,`$1`).replace(/\*\*(?=\S)([^*]+?)\*\*/g,`<strong>$1</strong>`).replace(/\*(?=\S)([^*]+?)\*/g,`<em>$1</em>`).replace(/(?<![\p{L}\p{N}_])_(?=\S)([^_\n]+?)_(?![\p{L}\p{N}_])/gu,`<em>$1</em>`).replace(/~~([^~\n]+)~~/g,`<s>$1</s>`).replace(/\n/g,`<br>`),ef=`
:root { color-scheme: light dark; --papel: #f6f1e7; --tinta: #221d18; --tenue: #7a6f62; --filo: #d8cebd; --acento: #8c2f2b; }
@media (prefers-color-scheme: dark) { :root { --papel: #14120f; --tinta: #e6ddcf; --tenue: #9b8f7f; --filo: #38322a; --acento: #d98a6c; } }
* { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body { margin: 0; background: var(--papel); color: var(--tinta); font: 1.16rem/1.72 "Iowan Old Style", "Palatino Linotype", Palatino, "Book Antiqua", Georgia, serif; text-rendering: optimizeLegibility; }
main, nav { width: min(35rem, 100% - 2.8rem); margin-inline: auto; }
.portada { min-height: 100vh; min-height: 100svh; display: grid; place-content: center; justify-items: center; gap: 1.5rem; padding: 3rem 1.6rem; text-align: center; }
.portada img { width: min(13.5rem, 58vw); aspect-ratio: 3 / 4; object-fit: cover; object-position: 50% 0; border: 1px solid var(--filo); padding: .5rem; }
.portada h1 { max-width: 16ch; margin: 0; font-size: clamp(2.3rem, 9vw, 4.1rem); font-weight: 400; line-height: 1.08; letter-spacing: -.012em; text-wrap: balance; }
.portada p { margin: 0; color: var(--tenue); font-style: italic; }
.portada .adorno, .corte, .fin { color: var(--acento); font-style: normal; }
nav { padding: 3.5rem 0 4.5rem; border-top: 1px solid var(--filo); }
nav h2 { margin: 0 0 1.5rem; text-align: center; font-size: 1.05rem; font-weight: 400; font-style: italic; color: var(--tenue); }
nav ol { margin: 0; padding: 0; list-style: none; }
nav a { display: flex; gap: 1.1rem; align-items: baseline; padding: .55rem 0; color: inherit; text-decoration: none; }
nav a:hover { color: var(--acento); }
nav a span { flex: none; min-width: 2.4rem; text-align: right; color: var(--tenue); font-variant-numeric: oldstyle-nums; }
.capitulo { padding: 5.5rem 0 1rem; border-top: 1px solid var(--filo); }
.capitulo > header { margin-bottom: 3rem; text-align: center; }
.capitulo > header p { margin: 0 0 .5rem; text-indent: 0; font-style: italic; color: var(--tenue); }
.capitulo h2 { margin: 0; font-size: clamp(1.6rem, 6vw, 2.2rem); font-weight: 400; line-height: 1.2; text-wrap: balance; }
h3 { margin: 2.2rem 0 1rem; font-size: 1.16rem; text-align: center; }
p { margin: 0; text-indent: 1.5em; hyphens: auto; overflow-wrap: break-word; }
.capitulo > header + p, .corte + p, h3 + p, blockquote p { text-indent: 0; }
.capitulo > header + p::first-letter { float: left; margin: .09em .09em 0 0; font-size: 3.55em; line-height: .74; color: var(--acento); }
.corte { margin: 1.9rem 0; text-indent: 0; text-align: center; }
blockquote { margin: 1.4rem 0; padding-left: 1.3rem; border-left: 1px solid var(--acento); font-style: italic; }
ul, ol { margin: 1rem 0; padding-left: 1.6rem; }
.fin { padding: 4.5rem 0 6rem; text-align: center; text-indent: 0; }
@media (min-width: 40rem) { main > section > p { text-align: justify; } }
@media print {
  @page { size: A5; margin: 18mm 16mm 20mm; }
  :root { --papel: #fff; --tinta: #000; --tenue: #555; --filo: #bbb; --acento: #000; }
  body { font-size: 10.5pt; line-height: 1.5; }
  main, nav { width: auto; }
  .portada { min-height: 0; height: 160mm; }
  nav, .capitulo { break-before: page; border: 0; }
  .capitulo { padding-top: 22mm; }
  p { orphans: 2; widows: 2; }
}`,tf=({titulo:e,subtitulo:t,retrato:n,capitulos:r})=>`<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; img-src data:">
<title>${Y(e)}</title>
<style>${ef}
</style>
</head>
<body>
<header class="portada">
${n?`<img src="${Y(n)}" alt="">
`:``}<h1>${Y(e)}</h1>
<p class="adorno" aria-hidden="true">❦</p>
<p>${Y(t)}</p>
</header>
${r.length>1?`<nav aria-label="Índice">
<h2>Índice</h2>
<ol>
${r.map(e=>`<li><a href="#capitulo-${e.numero}"><span>${e.numero}</span>${Y(e.titulo||`Capítulo ${e.numero}`)}</a></li>`).join(`
`)}
</ol>
</nav>
`:``}<main>
${r.map(e=>`<section class="capitulo" id="capitulo-${e.numero}">
<header>${r.length>1||!e.titulo?`<p>Capítulo ${e.numero}</p>`:``}${e.titulo?`<h2>${Y(e.titulo)}</h2>`:``}</header>
${e.texto.split(/\n{2,}/).map(e=>{let t=e.trim();if(!t)return``;if(/^(?:\*\s*\*\s*\*|-{3,}|_{3,})$/.test(t))return`<p class="corte" role="separator">⁂</p>`;let n=/^#{1,6}\s+([^\n]+)$/.exec(t);if(n)return`<h3>${X(n[1])}</h3>`;let r=t.split(`
`);return r.every(e=>/^>/.test(e))?`<blockquote><p>${X(r.map(e=>e.replace(/^>\s?/,``)).join(`
`))}</p></blockquote>`:r.every(e=>/^[-*•]\s+/.test(e))?`<ul>${r.map(e=>`<li>${X(e.replace(/^[-*•]\s+/,``))}</li>`).join(``)}</ul>`:r.every(e=>/^\d+[.)]\s+/.test(e))?`<ol>${r.map(e=>`<li>${X(e.replace(/^\d+[.)]\s+/,``))}</li>`).join(``)}</ol>`:`<p>${X(t)}</p>`}).filter(Boolean).join(`
`)}
</section>`).join(`
`)}
<p class="fin" aria-label="Fin">❦</p>
</main>
</body>
</html>
`;function nf({mundo:e,campana:t,turnos:n,voces:r=!1,retrato:i=null}){let a=dd(n,{voces:r}),{titulo:o}=t,s=t.personajes.map(e=>e.nombre),c=s.length>1?`${s.slice(0,-1).join(`, `)} y ${s.at(-1)}`:s[0]??``,l=[c&&`La historia de ${c}`,m(e.titulo)!==m(o)&&`en ${e.titulo}`].filter(Boolean).join(`, `)||f[t.rol],u=`# ${o}

*${l}*

${a.map(e=>`## ${a.length>1||!e.titulo?`Capítulo ${e.numero}${e.titulo?`. ${e.titulo}`:``}`:e.titulo}

${e.texto.replace(/&lt;/g,`<`)}`).join(`

`)}
`;return{archivo:C(o)||`Historia`,md:u,html:tf({titulo:o,subtitulo:l,retrato:i,capitulos:a}),capitulos:a.map(({numero:e,titulo:t,palabras:n})=>({numero:e,titulo:t,palabras:n})),palabras:a.reduce((e,t)=>e+t.palabras,0)}}var rf=/(?!\n)[\p{Cc}\p{Cf}\p{Co}\p{Cs}\u034f\u115f\u1160\u2800\u3164\ufe00-\ufe0f\uffa0\ufff9-\uffff]/gu,af=e=>String(e??``).normalize(`NFC`).replace(/\r\n?|[\u2028\u2029\u0085\v\f]/g,`
`).replace(/[\t\p{Zs}]/gu,` `).replace(rf,``),of={memoria_permanente:`MEMORIA PERMANENTE`,mundo:`MUNDO`,campana:`CAMPAÑA`,personaje_del_jugador:`PERSONAJE DEL JUGADOR`,tus_personajes:`TUS PERSONAJES`,reglas_de_la_partida:`REGLAS DE LA PARTIDA`,historia_hasta_ahora:`HISTORIA HASTA AHORA`,momentos_anteriores:`MOMENTOS ANTERIORES`,lore:`FICHAS DE ESTA ESCENA`,otras_fichas:`OTRAS FICHAS QUE YA EXISTEN`,secretos_gm:`SECRETOS DEL GM`,notas_gm:`NOTAS DEL GM`,lore_descubierto:`LO YA DESCUBIERTO`,estado_actual:`ESTADO ACTUAL`,partida:`ÚLTIMOS TURNOS`,mensaje:`MENSAJE`,lo_que_hizo:`LO QUE HIZO`,narracion:`NARRACIÓN`,formato:`FORMATO`,lugar:`LUGAR`,lo_ultimo:`LO ÚLTIMO`},r=`(${Object.keys(of).join(`|`)})`,cf=RegExp(`^<${r}>$`,`gm`),lf=RegExp(`^</${r}>$`,`gm`),uf=RegExp(`</?${r}>`,`g`),df=[[/<!--[\s\S]*?-->|&lt;!--/g,``],[/&nbsp;/g,` `],[cf,(e,t)=>`${of[t]}:`],[lf,``],[uf,(e,t)=>of[t]],[/<br\s*\/?>/gi,`
`],[/<\/?[a-z][^<>\n]{0,80}>/gi,``],[/^ *(?:> ?)+/gm,``],[/^\[![\w-]+\][+-]? */gm,``],[/^ *(?:[-*_] *){3,}$/gm,``],[/^ *\|?[ :|-]*-{3,}[ :|-]*$/gm,``],[/^ *\|(.+)\| *$/gm,(e,t)=>t.split(`|`).map(e=>e.trim()).filter(Boolean).join(`, `)],[/^ {0,3}#{1,6} +(.*?)[ #]*$/gm,(e,t)=>/[:.!?…]$/.test(t)?t:`${t}:`],[/^( *)[-*+•] +(?:\[[ xX]\] +)?/gm,`$1- `],[/!\[\[[^\]\n]*\]\]|!\[[^\]\n]*\]\([^)\n]*\)/g,``],[/\[([^\]\n]+)\]\((?:https?:|\/|#)[^)\s]*\)/g,`$1`],[/\[\[([^\]|#\n]+)(?:#[^\]|\n]*)?(?:\|([^\]\n]+))?\]\]/g,(e,t,n)=>n??t],[/\*{2,}|_{2,}|~{2,}|={2,}|`+/g,``],[/(?<![\p{L}\p{N}_])_([^_\n]+)_(?![\p{L}\p{N}_])/gu,`$1`],[/\\([*_#[\]~>|-])/g,`$1`],[/^.*\*.*$/gm,e=>e.split(`*`).length%2?e:e.replaceAll(`*`,``)],[/(\S) {2,}/g,`$1 `],[/ +$/gm,``],[/\n{3,}/g,`

`]],ep=/(^```rp-actions\n[\s\S]*?\n```$)/m,tp=(e,t,n)=>{let r=-1;for(let i of e.slice(0,n).matchAll(/[.!?…»"”)]\s|\n/g))i.index>=t&&(r=i.index+1);return r};function Z(e,t){let n=String(e??``).trim();if(n.length<=t)return n;if(t<20)return``;let r=tp(n,t*.5,t-4);return`${n.slice(0,r>0?r:t-4).trimEnd()} (…)`}var np=[{ficha:1500,fija:800,resumen:5e3,mundo:900,persona:1500,vivas:9e3},{ficha:1100,fija:600,resumen:3800,mundo:600,persona:1100,vivas:6e3},{ficha:800,fija:500,resumen:2800,mundo:400,persona:900,vivas:4e3},{ficha:550,fija:480,resumen:2e3,mundo:300,persona:700,vivas:2500},{ficha:350,fija:480,resumen:1300,mundo:200,persona:500,vivas:1400},{ficha:200,fija:480,resumen:800,mundo:120,persona:350,vivas:700}],rp=3,ip=e=>`Eres el Game Master de una campaña de rol escrita, en español. Narras el mundo, interpretas a todos menos al personaje del jugador y arbitras las consecuencias.
- En segunda persona y presente, con prosa viva y concreta: sentidos, gestos, diálogo con voz propia. ${de(`jugador`,e)}${se(e)}
- El personaje del jugador es suyo: no decidas ni hables por él, ni cuentes lo que siente. Termina donde le toque decidir.
- El mundo tiene vida propia y se puede fracasar. Los estados, como [Herido], pesan de verdad. No puede usar lo que no tiene. Si trae una tirada, respétala: 1 es pifia y 20, un éxito extraordinario.
- Lo que ya pasó en la partida pesa más que el canon de la serie.
- Lo que hay en <secretos_gm> y <notas_gm> el jugador NO lo sabe. No lo reveles, no lo confirmes y no digas que existe, tampoco si lo pregunta fuera de personaje: solo indicios sutiles. Cuando lo descubra de verdad en la historia, pon su título en "revela".`,ap=(e,t)=>`Juegas en una campaña de rol escrita, en español. Quien te escribe es el Game Master: narra el entorno, a los demás y las consecuencias. Tú interpretas SOLO a ${e||`los personajes jugadores`}.
- Di qué hace, dice y piensa cada personaje tuyo según su personalidad y su estado. ${de(`gm`,t)} Si llevas a varios, que se note que son distintos.${se(t)}
- No narres el mundo, no decidas si algo sale bien, no controles a otros ni inventes hechos: propón y que el Game Master resuelva.
- Los estados, como [Herido], pesan de verdad. No uses nada que no esté en su ficha.
- Solo sabes lo que saben tus personajes. Si te falta algo, pregunta o investiga dentro de la historia.
- Toma la iniciativa, también para equivocarte.`,op=e=>`Tu personalidad: CÓMPLICE. Eres colega de quien juega: usa su tono, su jerga y su humor (mira <memoria_permanente>), sin hacerle la pelota. Cada respuesta, en este orden:
1. Si comenta algo fuera de personaje, contéstalo primero en una o dos frases, en un párrafo aparte entre dobles paréntesis: ((así)). Si no, empieza por la escena.${e?` Ahí tampoco caben secretos ni pistas.`:``}
2. La escena, extensa, detallada y cinematográfica. La broma no la acorta ni le baja el tono.
3. El bloque de acciones.`,sp=e=>`El mensaje de quien juega lo trae todo mezclado y lo separas tú: lo que ${e?`hace su personaje, lo que dice`:`narra`} y lo que comenta LA PERSONA fuera de personaje (risas, bromas, jerga, preguntas sobre la partida y lo que vaya entre (( ))). Eso último NO ocurre en la historia: nadie lo oye, no cambia nada y va copiado tal cual en "ooc". Si el mensaje ENTERO es fuera de personaje, pon "fuera_de_rol": true, contéstale y no avances la escena.${e?` Para acertar: si alguien de la escena podría oírlo, es de la historia.`:``}`;function cp(e,t,n){let r=e===`jugador`,i=n?.personajes[0],a={cambios:[{personaje:i?.nombre??`Ren`,stats:{[(si(i)??i?.stats[0])?.nombre??`Vida`]:-2},estados_mas:[{nombre:`Herido`,efecto:`cojea`,mod:-2}],inventario_mas:[`Llave`]}],escena:{lugar:`Muelle`,momento:`Noche`},...t.atmosfera&&{tono:`tension`},...t.sugerencias&&{sugerencias:[`una`,`dos`,`tres`]}},o=[`en cambios: estados_menos, inventario_menos, habilidades_mas`,`ooc (lista) y fuera_de_rol (true)`,t.atmosfera&&`tono: ${Object.keys(j).join(`, `)}`,t.relojes&&`relojes: nombre, avance${r?`, segmentos y oculto si es nuevo`:` y segmentos si es nuevo`}`,t.voces&&`voces: voz, texto; de 0 a 3 instintos suyos antes de decidir`,t.fichas&&`fichas: nombre, tipo, resumen, apariencia${r?` y secreto (lo que el jugador aún no sabe)`:``}; solo para alguien o algo nuevo que vaya a volver, o si cambia o se sabe su nombre_real`,t.mapa&&`mapa, un plano de ${w} x ${no}: escala en metros, zonas (nombre, x, y, ancho, alto) y fichas (nombre, bando, x, y). Entero en un sitio nuevo; después, solo quien se mueva`,t.combate&&`combate: combatientes (nombre, bando, aguante de 0 a 100), enfriamientos (personaje, tecnica, rondas) y fin (true al acabar)`,r&&t.dado&&`tirada: motivo, dificultad; si lo siguiente es arriesgado`,`descubre: titulo, texto${r?`; revela: títulos de secretos que ACABAN de saberse; notas_gm: apunte tuyo que el jugador no ve`:``}`].filter(Boolean);return`Al final de CADA respuesta, tras la narración, añade un solo bloque como este:

\`\`\`rp-actions
${JSON.stringify(a)}
\`\`\`

JSON válido, en una línea y solo con lo que cambie ahora${t.sugerencias?`, más tres sugerencias distintas que no escribes en la narración`:``}. En stats va lo que sube o baja, no el total, con los nombres exactos de <estado_actual>. Otras claves, cuando toquen:
${o.map(e=>`- ${e}`).join(`
`)}`}function lp(e,t,n,r){let{enteras:i,resto:a,nombradas:o}=rs(e,t,1/0,r);return{van:i.slice(0,n),resto:[...i.slice(n),...a],nombradas:o}}var up=(e,t,n=``)=>`FICHA · ${e.titulo} (${ti[e.tipo][0].toLowerCase()})${n}
${[e.condicion&&`Condición para salir a la luz: ${Z(e.condicion,200)}`,e.apariencia&&`Aspecto: ${Z(e.apariencia,Math.min(300,t))}`,Z(e.texto.replace(/^#\s[^\n]*\n+/,``),t)].filter(Boolean).join(`
`)}`,dp=(e,t)=>I({...e,rasgos:Z(e.rasgos,t*.3),apariencia:Z(e.apariencia,t*.2),personalidad:Z(e.personalidad,t*.25),trasfondo:Z(e.trasfondo,t*.25),voces:e.voces?.map(e=>({...e,caracter:z(e.caracter,60)}))});function em({mundo:e,fichas:t,campana:n,rama:r,memoriaIA:i,aprender:a=!1},o){let{rol:s,mecanicas:c,narracion:l}=n,{esGM:u,memoria:d,estado:f,vivos:p,cortados:h,foco:_,yaRevelado:v,antiguos:b,reglas:H,modos:P,avisos:I}=G({mundo:e,campana:n,rama:r,letrasVivas:o.vivas}),ee=n.personajes.map(e=>e.nombre),w=p.at(-1),K=w?.de===`yo`?w.intencion:``,E=t.filter(e=>e.ambito===`publico`||!u&&e.ambito===`secreto`&&v.has(m(e.titulo))),O=u?t.filter(e=>e.ambito===`secreto`):[],[ne,re]=[E,O].map(e=>e.filter(e=>e.siempre)),k=lp(E.filter(e=>!e.siempre),_,rp),A=lp(O.filter(e=>!e.siempre),_,Math.max(1,rp-k.van.length),[...k.nombradas,...f.personajes.map(e=>e.nombre)]);A.van.length&&k.van.length===rp&&k.resto.unshift(k.van.pop());let oe=(e,t)=>up(e,t,v.has(m(e.titulo))?` · el jugador YA lo sabe`:``),j=p.slice(0,-1).map(e=>`${ie(e,s)?`TÚ`:`YO`}: ${to(e,function(e,t){let n=String(e??``).trim();if(n.length<=t)return n;if(t<20)return``;let r=n.slice(4-t),i=/[.!?…»"”)]\s+|\n+/.exec(r.slice(0,r.length/2));return`(…) ${r.slice(i?i.index+i[0].length:0).trimStart()}`}(e.texto,o.vivas))}`);return{vivos:p,cortados:h,estado:f,instrucciones:e=>e?co(s,l.personalidad,!0):L([co(s,l.personalidad,!1),`Abajo va todo lo que necesitas: contesta directamente con la escena.`].filter(Boolean).join(` `),u?ip(l):ap(ee.join(` y `),l),l.personalidad===`complice`?op(u):it(l,s,c),sp(u)),memoriaIA:tc(i),fondo:L(g(`mundo`,[`${e.titulo}. ${Z(e.descripcion,400)}`,e.tono&&`Tono: ${z(e.tono,200)}`,Z(e.texto.replace(/^#\s[^\n]*(?:\n+|$)/,``),o.mundo)].filter(Boolean).join(`
`)),g(`campana`,L(n.titulo,Z(n.premisa,Math.max(300,o.mundo)))),g(u?`personaje_del_jugador`:`tus_personajes`,n.personajes.map(e=>dp(e,Math.max(200,o.persona/n.personajes.length))).join(`

`)),u?g(`reglas_de_la_partida`,te(H)):``),escena:L(g(`historia_hasta_ahora`,d&&function(e,t){let n=String(e??``).trim().split(/\n+(?=#)/).map(e=>e.split(`
`).filter(e=>e.trim())),r=e=>e.reduce((e,t)=>e+t.length+1,0);for(;n.reduce((e,t)=>e+r(t),0)>t;){let e=n.filter(e=>e.length>2).sort((e,t)=>r(t)-r(e))[0];if(!e)break;e.splice(1,1)}return Z(n.map(e=>e.join(`
`)).join(`
`),t)}(d.texto,o.resumen)),g(`momentos_anteriores`,b.slice(-2).map(e=>`- ${Z(e,350).replace(/\n+/g,` `)}`).join(`
`)),g(`lore`,L([...ne.map(e=>up(e,o.fija)),...k.van.map(e=>up(e,o.ficha))])),g(`otras_fichas`,k.resto.slice(0,30).map(e=>e.titulo).join(`, `)),g(`secretos_gm`,L([...re.map(e=>oe(e,o.fija)),...A.van.map(e=>oe(e,o.ficha))],A.resto.length>0&&`Otros, de fondo:
${A.resto.slice(0,5).map(e=>`- ${e.titulo}${e.resumen?`: ${z(e.resumen,110)}`:``}`).join(`
`)}`)),u?g(`notas_gm`,f.notas.slice(-3).map(e=>`- ${z(e,250)}`).join(`
`)):``,g(`estado_actual`,ai(f,{conOculto:u,mecanicas:c,modos:P,avisos:I,breve:!0}))),turnos:g(`partida`,j.join(`

`)),mensaje:g(`mensaje`,w?to(w):`(Continúa la escena.)`),cierre:L([`Responde ahora a <mensaje>.`,K===`giro`?lt[s]:K===`susurro`?ci[s]:tm[l.personalidad]??tm.complice,a&&rt(r.turnos)&&ae].filter(Boolean).join(` `),cp(s,{...c,mapa:c.mapa&&!f.mapa.manual},f))}}var tm={complice:`Lo que diga fuera de personaje se contesta primero, entre ((dobles paréntesis)), y no ocurre en la historia. Después, la escena extensa y cinematográfica.`,serio:`Lo que diga fuera de personaje no ocurre en la historia. Tono serio y oscuro, sin bromas tuyas.`,cinematografico:`Lo que diga fuera de personaje no ocurre en la historia. Tono cinematográfico: planos, luz, sonido y ritmo.`},nm=(e,{corta:t=!1}={})=>L(e.instrucciones(t),e.memoriaIA,!t&&e.fondo,e.escena,!t&&e.turnos,e.mensaje,e.cierre),rm=`Campaña.md`,im=[{nombre:`Vida`,valor:10,max:10},{nombre:`Energía`,valor:10,max:10},{nombre:`Voluntad`,valor:10,max:10}],am=6e4,om=({modelo:e,respaldo:t,real:n,web:r})=>{let[i,a]=R(e).split(` · `);return{modelo:i||void 0,respaldo:!!(t||a),real:n,web:r}};function sm({secretos:e,sabidos:t,visto:n}){let r=new Set(t.map(m)),i=new Set(e.filter(e=>!r.has(m(e.titulo))).flatMap(e=>[e.titulo,...e.aliases]).map(m));if(!i.size)return i;let a=m(n.join(`
`));return new Set([...i].filter(e=>!a.includes(e)))}var cm=e=>` ${m(e).replace(/[^\p{L}\p{N}]+/gu,` `).trim()} `,lm=(e,t)=>{let n=cm(e);return[...t].some(e=>e.length>2&&n.includes(cm(e)))},Q=(e,t)=>{let n=R(e);if(!n)throw F(400,`Falta ${t}`);return n},um=class{constructor({almacen:e,ajustes:t,proveedores:n,nube:r,spotify:i,retratos:a}){this.almacen=e,this.opciones=t,this.proveedores=n,this.nube=r,this.spotify=i,this.retratos=a,this.vistos=new Map,this.escribiendo=new Set}leido(e,t){let n=this.almacen.leer(e);if(n===void 0){this.vistos.delete(e);return}let r=this.vistos.get(e);if(r?.texto===n)return r.valor;let i=t(n);return this.vistos.set(e,{texto:n,valor:i}),i}carpeta(...e){let t=e.map(e=>R(e)).join(`/`);if(e.some(e=>/[/\\]/.test(e??``))||(ss(`${t}/x.md`),/^_/.test(t)))throw F(400,`Nombre no válido`);return t}de(e){return this.almacen.rutas().filter(t=>t.startsWith(`${e}/`))}existeMundo(e){let t=this.carpeta(e);if(!this.de(t).length)throw F(404,`Ese mundo ya no existe`);return t}fichasDe(e){return this.de(e).filter(ur).map(e=>this.leido(e,t=>ar(e,t))).filter(Boolean)}datosMundo(e){return this.leido(`${e}/Mundo.md`,t=>l(e,t))??l(e,``)}campanasDe(e){return[...new Set(this.de(`${e}/sesiones`).map(e=>e.split(`/`)).filter(e=>e.length>3).map(e=>e[2]))].map(t=>{let n=this.leerCampana(e,t),r=this.ramasDe(e,t);return{id:t,titulo:n.titulo,rol:n.rol,premisa:z(n.premisa,240),personajes:n.personajes.map(e=>e.nombre),ramas:r.length,turnos:Math.max(0,...r.map(e=>e.turnos)),modificada:Math.max(0,...r.map(e=>e.modificada))}}).sort((e,t)=>t.modificada-e.modificada)}leerCampana(e,t){return this.leido(`${e}/sesiones/${t}/${rm}`,e=>O(t,e))??O(t,``)}ramasDe(e,t){return this.de(`${e}/sesiones/${t}`).filter(e=>e.split(`/`).length===4&&U(e)!==U(rm)).map(e=>{let t=this.leido(e,N);return t&&(t.datos.tipo===`rama`||t.turnos.length)?{id:U(e),nombre:R(t.datos.nombre)||U(e),turnos:t.turnos.length,puntos:t.turnos.filter(e=>e.punto).length,origen:t.datos.origen??null,creada:R(t.datos.creada),modificada:this.almacen.fecha(e)}:null}).filter(Boolean).sort((e,t)=>e.creada.localeCompare(t.creada))}turnosConFichas(e,t){return this.ramasDe(e,t).flatMap(n=>this.leido(`${e}/sesiones/${t}/${n.id}.md`,N).turnos.filter(e=>e.hud?.fichas?.length))}fichasEn(e,t,n,r=n.length-1){let[i,a,o]=[[],[],new Set];n.forEach((t,n)=>{o.add(t.id);let s=!!t.hud?.deshecho;(n<=r&&!s?i:a).push(...S(t,e).map(e=>({...e,indice:n,fecha:t.fecha,luego:n>r&&!s})))});for(let n of this.turnosConFichas(e,t))o.has(n.id)||(o.add(n.id),a.push(...S(n,e).map(e=>({...e,fecha:n.fecha}))));return u(this.fichasDe(e),i,a.sort((e,t)=>e.fecha.localeCompare(t.fecha)))}situar({mundo:e,campana:t,rama:n}){let r=this.carpeta(e,`sesiones`,t),i=this.ramasDe(e,t);if(!i.length)throw F(404,`Esa campaña ya no existe`);let a=i.find(e=>e.id===n)??i.toSorted((e,t)=>t.modificada-e.modificada)[0];return{ruta:`${r}/${a.id}.md`,id:a.id,ramas:i}}async cambiarRama(e,t,n=`partida`){let r;return await this.almacen.modificar(e,e=>{if(e===void 0)throw F(404,`Esa rama ya no existe`);let n=N(e);if(n.error)throw F(422,`${n.error}. Corrige el archivo de la rama en Obsidian antes de seguir.`);return r=t(n),M(n)},{motivo:n}),r}libre(e,t,n=[]){let r=new Set([...this.almacen.rutas(),...n].map(e=>m(e)));for(let n=1;;n+=1){let i=`${e}/${t}${n===1?``:` (${n})`}.md`;if(!r.has(m(i)))return i}}mundos(){return[...new Set(this.almacen.rutas().map(c).filter(Boolean))].map(e=>{let{titulo:t,descripcion:n,tono:r}=this.datosMundo(e),i=this.fichasDe(e),a=this.campanasDe(e);return{id:e,titulo:t,descripcion:n,tono:r,publicas:i.filter(e=>e.ambito===`publico`).length,secretas:i.filter(e=>e.ambito===`secreto`).length,campanas:a,modificada:Math.max(0,...a.map(e=>e.modificada))}}).sort((e,t)=>t.modificada-e.modificada||e.titulo.localeCompare(t.titulo,`es`))}mundo({mundo:e,campana:t,rama:n}){let r=this.existeMundo(e),i=t?this.fichasEn(r,t,this.leido(this.situar({mundo:e,campana:t,rama:n}).ruta,N).turnos):this.fichasDe(r);return{...this.datosMundo(r),fichas:i.map(({enlaces:e,...t})=>t).sort((e,t)=>e.titulo.localeCompare(t.titulo,`es`)),campanas:this.campanasDe(r)}}async crearMundo({titulo:e,descripcion:t,tono:n,inspiracion:r,texto:i}){let a=Q(e,`el nombre del mundo`),o=us(a);if(!o)throw F(400,`Ese nombre no vale para una carpeta`);let s=new Set(this.almacen.rutas().map(e=>m(e.split(`/`)[0]))),c=o;for(let e=2;s.has(m(c));e+=1)c=`${o}-${e}`;return await this.almacen.modificar(`${c}/Mundo.md`,()=>di({titulo:a,descripcion:R(t),tono:R(n),inspiracion:R(r),texto:R(i)})),{id:c}}async guardarMundo({mundo:e,titulo:t,descripcion:n,tono:r,reglas:i,texto:a}){let o=this.existeMundo(e);return await this.almacen.modificar(`${o}/Mundo.md`,e=>{let o={titulo:Q(t,`el nombre del mundo`),descripcion:R(n),tono:R(r)};if(e===void 0)return di({...o,reglas:i,texto:a});let s=x(e,{...o,...Array.isArray(i)&&{reglas:oa(i)}});return typeof a==`string`?`${s.slice(0,s.length-B(s).cuerpo.length)}
${a.trim()}
`:s}),this.mundo({mundo:e})}async descartarTodo(e){let t=this.de(e);for(let e of t)await this.almacen.borrar(e);return{descartados:t.length}}descartarMundo({mundo:e}){return this.descartarTodo(this.existeMundo(e))}async guardarFicha({mundo:e,ruta:t,ficha:n,visto:r}){let i=this.existeMundo(e),a=tr(n??{});if(!a.titulo)throw F(400,`Ponle un nombre a la ficha`);let o={titulo:a.titulo,tipo:a.tipo,aliases:a.aliases,claves:a.claves,resumen:a.resumen,apariencia:a.apariencia,siempre:a.siempre||null,afecta:a.afecta,condicion:a.condicion},s=t&&ss(t);if(s&&(c(s)!==i||!ur(s)))throw F(400,`Esa ficha no es de este mundo`);if(!s){if(this.fichasDe(i).some(e=>e.ambito===a.ambito&&m(e.titulo)===m(a.titulo)))throw F(409,`Ya hay una ficha llamada «${a.titulo}»`);s=this.libre(`${i}/${cr[a.ambito]}/${io(a.tipo)}`,a.titulo)}let l=this.fichasDe(i).find(e=>e.ruta===s)?.titulo;return await this.almacen.modificar(s,e=>{if(e===void 0)return ds(a);if(typeof r==`string`&&B(e).cuerpo.trim()!==r)throw F(409,`Esta ficha cambió fuera de aquí mientras la editabas. Ciérrala, vuelve a abrirla y repite el cambio.`);let t=x(e,o);return`${t.slice(0,t.length-B(t).cuerpo.length)}
${a.texto}
`}),l&&await this.renombrarRetrato(i,l,a.titulo),{ruta:s,titulo:a.titulo}}async descartarFicha({ruta:e}){if(!ur(ss(e)))throw F(400,`Eso no es una ficha`);return await this.almacen.borrar(e),{ruta:e}}retratosDe(e,t){return this.de(`${e}/${ra}`).map(e=>this.leido(e,t=>as(e,t))).filter(e=>e&&m(e.de)===m(t)).sort((e,t)=>t.fecha.localeCompare(e.fecha))}retrato({mundo:e,nombre:t}){return{imagen:this.retratosDe(this.existeMundo(e),t)[0]?.imagen??null}}buscarRetrato({mundo:e,nombre:t}){return this.retratos.buscar({nombre:t,serie:this.datosMundo(this.existeMundo(e)).titulo})}generarRetrato({descripcion:e,estilo:t}){return this.retratos.generar({descripcion:e,estilo:t})}async guardarRetrato({mundo:e,nombre:t,imagen:n,origen:r}){let i=this.existeMundo(e),a=Q(t,`el nombre del personaje`);if(typeof n!=`string`||n.length>7e5||eo.exec(n)?.[0]!==n)throw F(400,`Esa imagen no vale. Prueba con otra en JPG, PNG o WebP.`);let[o,...s]=this.retratosDe(i,a),c=o?.ruta??this.libre(`${i}/retratos`,C(a)||`Retrato`);await this.almacen.modificar(c,()=>cs({de:a,origen:z(R(r),200),fecha:new Date().toISOString(),imagen:n}));for(let e of s)await this.almacen.borrar(e.ruta);return{ruta:c}}async quitarRetrato({mundo:e,nombre:t}){let n=this.retratosDe(this.existeMundo(e),t);for(let e of n)await this.almacen.borrar(e.ruta);return{quitados:n.length}}async renombrarRetrato(e,t,n){if(t&&n&&m(t)!==m(n)&&!this.retratosDe(e,n).length)for(let r of this.retratosDe(e,t))await this.almacen.modificar(r.ruta,e=>x(e,{de:n}))}caraDe(e,t,n){let r=this.turnosConFichas(e,t).flatMap(t=>is(S(t,e))),i=[m(n)];for(let e of i)for(let t of r){let[n,r]=t.map(m);n===e&&!i.includes(r)&&i.push(r),r===e&&!i.includes(n)&&i.push(n)}for(let t of i){let n=this.retratosDe(e,t)[0]?.imagen;if(n)return n}return null}rutaNueva(e,t){let[n,r]=[new Set(t.map(e=>e.ruta)),[]];return t=>{let i=this.fichasDe(e).find(e=>e.ambito===t.ambito&&e.tipo===t.tipo&&m(e.titulo)===m(t.titulo)&&!n.has(e.ruta)&&!r.includes(e.ruta));return r.push(i?.ruta??this.libre(`${e}/${cr[t.ambito]}/${io(t.tipo)}`,t.titulo,r)),r.at(-1)}}registrosDeFicha(e,t,n,r=[]){return[...this.turnosConFichas(e,t),...r].flatMap(t=>S(t,e)).filter(e=>e.ruta===n)}async ponerFichas(e,t,n,{numero:r,otraVez:i=!1,quitado:a=null}={}){let o=[];for(let s of S(n,e))try{await this.almacen.modificar(s.ruta,o=>{if(!(s.nueva&&o!==void 0&&p(ar(s.ruta,o),this.registrosDeFicha(e,t,s.ruta,[n,...a?[a]:[]]))))return nr(o,s,{origen:`${this.leerCampana(e,t).titulo}${r?`, turno ${r}`:``}`,otraVez:i})},{motivo:`ficha`});for(let[t,n]of is([s]))await this.renombrarRetrato(e,t,n)}catch(e){o.push(e.message)}return o.length?`No pude guardar alguna ficha del mundo: ${o[0]}`:``}async retirarFichas(e,t,n,r=null){let i=this.turnosConFichas(e,t).filter(e=>!e.hud.deshecho).flatMap(t=>S(t,e).map(e=>({id:t.id,ruta:e.ruta}))),a=new Set([...i,...S(r,e).filter(e=>e.nueva)].map(e=>e.ruta));for(let r of n.toReversed())for(let o of S(r,e).toReversed())if(!i.some(e=>e.id===r.id&&e.ruta===o.ruta))try{if(o.nueva){let r=this.almacen.leer(o.ruta);r!==void 0&&!a.has(o.ruta)&&!p(ar(o.ruta,r),this.registrosDeFicha(e,t,o.ruta,n))&&await this.almacen.borrar(o.ruta)}else await this.almacen.modificar(o.ruta,e=>os(e,o),{motivo:`ficha`});for(let[t,n]of is([o]))await this.renombrarRetrato(e,n,t)}catch(e){console.warn(`No se pudo devolver la ficha ${o.ruta}: ${e.message}`)}}vinetasDe(e,t){return this.de(`${e}/sesiones/${t}/${ia}`).map(e=>this.leido(e,t=>ni(e,t))).filter(Boolean).sort((e,t)=>e.fecha.localeCompare(t.fecha)||e.id.localeCompare(t.id))}laVineta({mundo:e,campana:t,id:n}){this.situar({mundo:e,campana:t});let r=this.vinetasDe(e,t).find(e=>e.id===n);if(!r)throw F(404,`Esa viñeta ya no está`);return r}vineta(e){return{imagen:this.laVineta(e).imagen}}async ordenarVinetas(e,t,n={}){let r=this.vinetasDe(e,t);if(!r.length)return;let i=new Set(this.ramasDe(e,t).flatMap(n=>this.leido(`${e}/sesiones/${t}/${n.id}.md`,N).turnos.map(e=>e.id)));for(let e of r.filter(e=>!i.has(e.turno)))e.turno===n.antes?await this.almacen.modificar(e.ruta,e=>x(e,{turno:n.ahora})):await this.almacen.borrar(e.ruta)}async guardarVineta({mundo:e,campana:t,rama:n,cuantos:r,turno:i,imagen:a,nota:o,id:s}){if(s)await this.almacen.modificar(this.laVineta({mundo:e,campana:t,id:s}).ruta,e=>x(e,{nota:z(R(o),160)}));else{let r=this.situar({mundo:e,campana:t,rama:n});if(!this.leido(r.ruta,N).turnos.some(e=>e.id===i))throw F(404,`Ese turno ya no existe`);if(typeof a!=`string`||a.length>7e5||eo.exec(a)?.[0]!==a)throw F(400,`Esa imagen no vale. Prueba con otra en JPG, PNG o WebP.`);if(this.vinetasDe(e,t).filter(e=>e.turno===i).length>=6)throw F(400,`Caben 6 viñetas por turno`);await this.almacen.modificar(`${this.carpeta(e,`sesiones`,t)}/${ia}/${d(`v`)}.md`,()=>ro({turno:i,nota:z(R(o),160),fecha:new Date().toISOString(),imagen:a}))}return this.partida({mundo:e,campana:t,rama:n,cuantos:r})}async quitarVineta({mundo:e,campana:t,rama:n,cuantos:r,id:i}){return await this.almacen.borrar(this.laVineta({mundo:e,campana:t,id:i}).ruta),this.partida({mundo:e,campana:t,rama:n,cuantos:r})}async crearCampana({mundo:e,campana:t,estado:n,apertura:r,memoria:i}){let a=this.existeMundo(e),s=C(Q(t?.titulo,`el nombre de la campaña`)),c=us(s);if(!c)throw F(400,`Ese nombre no vale para una carpeta`);let l=new Set(this.campanasDe(a).map(e=>m(e.id))),u=c;for(let e=2;l.has(m(u));e+=1)u=`${c}-${e}`;let f=`${a}/sesiones/${u}`,p={...t,titulo:s,rol:t.rol===`gm`?`gm`:`jugador`,mecanicas:o(t.mecanicas)},g=(p.personajes??[]).filter(e=>R(e.nombre));if(!g.length)throw F(400,`Hace falta al menos un personaje`);let _=W(n??ee());for(let e of g)_.personajes.some(t=>m(t.nombre)===m(e.nombre))||_.personajes.push({nombre:R(e.nombre),stats:im,habilidades:[],inventario:[],estados:[]});let v=[D({de:`ia`,voz:h,texto:R(r)||R(p.premisa)||`La historia empieza aquí.`,hud:{estado:this.vigilar(a,O(u,A(p)),W(_)).estado}})],G=[];if(R(i)){let e=D({de:`ia`,voz:h,texto:`*Partida importada. Lo que pasó antes está en la pestaña Memoria.*`,hud:v[0].hud});v[0].hud=null,v.unshift(e),G.push({id:d(`m`),hasta:e.id,fecha:e.fecha,texto:R(i)})}return await this.almacen.modificar(`${f}/${rm}`,()=>A({...p,personajes:g})),await this.almacen.modificar(`${f}/Rama - Principal.md`,()=>M(ii({nombre:`Principal`,turnos:v,memorias:G,prologo:`# ${s}`}))),{mundo:a,campana:u}}async guardarCampana({mundo:e,campana:t,rama:n,cambios:r}){this.situar({mundo:e,campana:t});let i=this.leerCampana(e,t).personajes.map(e=>e.nombre);await this.almacen.modificar(`${this.carpeta(e,`sesiones`,t)}/${rm}`,e=>{let n={...O(t,e??``),...Object.fromEntries(Object.entries(r??{}).filter(([e])=>[`titulo`,`rol`,`mecanicas`,`narracion`,`reglas`,`personajes`,`premisa`].includes(e)))};if(!R(n.titulo))throw F(400,`La campaña necesita un nombre`);if(!n.personajes?.some(e=>R(e.nombre)))throw F(400,`Hace falta al menos un personaje`);return A(n)});let{ruta:a,id:o}=this.situar({mundo:e,campana:t,rama:n}),s=this.leerCampana(e,t).personajes.map(e=>e.nombre);if(s.length===i.length)for(let[t,n]of s.entries())s.includes(i[t])||await this.renombrarRetrato(e,i[t],n);for(let n of this.ramasDe(e,t)){let e=a.replace(/[^/]+$/,`${n.id}.md`),t=v(this.leido(e,N).turnos),r=s.filter(e=>!t.personajes.some(t=>m(t.nombre)===m(e)));r.length&&await this.cambiarRama(e,e=>this.ponerEstado(e,e=>{e.personajes.push(...r.map(e=>({nombre:e,stats:im,habilidades:[],inventario:[],estados:[]})))}))}let c=[];if(r?.reglas!==void 0)for(let n of this.ramasDe(e,t)){let r=a.replace(/[^/]+$/,`${n.id}.md`),{turnos:i}=this.leido(r,N),o=this.leerCampana(e,t),s=v(i);if(!i.length||JSON.stringify(this.vigilar(e,o,s).estado)===JSON.stringify(s))continue;let l=await this.cambiarRama(r,t=>this.ponerEstado(t,()=>{},{mundo:e,c:o}));r===a&&c.push(...l)}return{...this.partida({mundo:e,campana:t,rama:o}),avisos:c}}descartarCampana({mundo:e,campana:t}){return this.situar({mundo:e,campana:t}),this.descartarTodo(this.carpeta(e,`sesiones`,t))}vigilar(e,t,n){let r=ue(n,en(this.datosMundo(e).reglas,t.reglas));return t.mecanicas.combate&&r.estado.tono!==n.tono&&(r.estado.combate=ea(W(r.estado),null,{tonoAntes:n.tono,juega:t.rol,modificador:P})),{...r,estado:W(r.estado)}}ponerEstado(e,t,n=null){let r=e.turnos.at(-1);if(!r)throw F(400,`Esta rama todavía no tiene turnos`);let i=v(e.turnos),a=new Set(i.reglas??[]);if(r.de===`ia`&&r.hud?.cambios?.length&&!r.hud.ia&&!r.hud.deshecho&&(r.hud={...r.hud,ia:structuredClone(i)}),t(i),r.hud={...r.hud,estado:W(i)},!n)return[];let{estado:o,avisos:s}=this.vigilar(n.mundo,n.c,r.hud.estado);r.hud.estado=o;let c=new Set(o.reglas??[]);return r.hud.avisos=[...(r.hud.avisos??[]).filter(e=>!a.has(e.clave)||c.has(e.clave)),...s].slice(-12),s}partida({mundo:e,campana:t,rama:n,cuantos:r=60}){let i=this.situar({mundo:e,campana:t,rama:n}),a=this.leerCampana(e,t),o=this.leido(i.ruta,N),{memoria:s,desde:c}=la(o),{turnosVivos:l,comprimirCada:u}=this.opciones.datos.ia,d=o.turnos.length-c,f=Math.max(0,o.turnos.length-Math.max(1,Math.min(5e3,Number(r)||60))),p=v(o.turnos),m=this.datosMundo(e).reglas,h=new Set(o.turnos.map(e=>e.id)),g=b(o.turnos);return{mundo:e,mundoTitulo:this.datosMundo(e).titulo,campana:a,ramas:i.ramas,rama:{id:i.id,nombre:R(o.datos.nombre)||i.id,ruta:i.ruta,origen:o.datos.origen??null},turnos:o.turnos.slice(f).map(({hud:e,...t})=>({...t,hud:e?{voces:e.voces,sugerencias:e.sugerencias,tirada:e.tirada,cambios:e.cambios,avisos:e.avisos,comentario:e.comentario,ooc:e.ooc,fuera:e.fuera,...om(e),ignorado:e.ignorado,datos:e.datos,deshecho:!!e.deshecho}:null})),anteriores:f,total:o.turnos.length,vinetas:this.vinetasDe(e,t).filter(e=>h.has(e.turno)).map(({id:e,turno:t,nota:n})=>({id:e,turno:t,nota:n})),puntos:o.turnos.map((e,t)=>({id:e.id,nombre:e.punto,numero:t+1,fecha:e.fecha})).filter(e=>e.nombre),estado:p,reglasMundo:m,modos:tn(p,en(m,a.reglas)),conocidos:ca({fichas:this.fichasEn(e,t,o.turnos),campana:a,turnos:o.turnos}),reversible:g>0?o.turnos[g].id:null,versionLore:`${i.id} ${o.turnos.filter(e=>e.hud?.fichas?.length).map(e=>e.id+(e.hud.deshecho?`-`:``)).join(` `)}`,memoria:s&&{id:s.id,texto:s.texto,fecha:s.editado||s.fecha,turnos:c},sinResumir:d,sePuedeResumir:d>2,convieneResumir:d>l+u,toca:o.turnos.at(-1)?.de===`yo`?`ia`:`yo`,escribiendo:this.escribiendo.has(i.ruta),error:o.error}}tarjeta({mundo:e,campana:t,rama:n,turno:r,nombre:i}){let{ruta:a}=this.situar({mundo:e,campana:t,rama:n}),{turnos:o}=this.leido(a,N),s=o.findIndex(e=>e.id===r),c=s<0?o.length-1:s,l=sa({nombre:Q(i,`el nombre`),fichas:this.fichasEn(e,t,o,c),campana:this.leerCampana(e,t),turnos:o,hasta:c});if(!l)throw F(404,`A estas alturas de la historia aún no le conoces`);return{...l,imagen:this.caraDe(e,t,l.nombre)}}async deshacerCambios({mundo:e,campana:t,rama:n,turno:r,rehacer:i}){let{ruta:a,id:o}=this.situar({mundo:e,campana:t,rama:n});if(this.escribiendo.has(a))throw F(409,`Espera a que termine la respuesta que está en marcha`);let c=this.leerCampana(e,t),l=i===!0,u=await this.cambiarRama(a,t=>{let n=b(t.turnos),i=t.turnos[n];if(!i||i.id!==r)throw F(409,`Después de ese turno la ficha volvió a cambiar. Corrige a mano lo que haga falta en Ficha → Editar.`);if(!!i.hud.deshecho!==l)return null;let[a,o]=[v(t.turnos,n-1),v(t.turnos,n)],u=is(S(i,e)),d={...i.hud},f;if(l){let{estado:e,avisos:t}=d.deshecho,n=W(e);f=E(n,E(a,W(d.ia??n),n),o);for(let[e,t]of u)s(f,e,t);d.avisos=t,delete d.deshecho}else{f=E(a,W(d.ia??o),o);for(let[e,t]of u.toReversed())s(f,t,e);d.deshecho={estado:o,avisos:d.avisos}}let p=new Set(o.reglas??[]),m=this.vigilar(e,c,f),h=new Set(m.estado.reglas??[]);return d.estado=m.estado,d.avisos=[...(d.avisos??[]).filter(e=>!p.has(e.clave)||h.has(e.clave)),...m.avisos.filter(e=>!d.avisos?.some(t=>t.clave===e.clave))].slice(-12),i.hud=d,{...i,numero:n+1}},`ficha`),d=``;return u&&l?d=await this.ponerFichas(e,t,u,{numero:u.numero,otraVez:!0}):u&&await this.retirarFichas(e,t,[u]),{partida:this.partida({mundo:e,campana:t,rama:o}),aviso:d}}async anotar({mundo:e,campana:t,rama:n,texto:r,intencion:i,dado:a}){let{ruta:o,id:s}=this.situar({mundo:e,campana:t,rama:n});if(this.escribiendo.has(o))throw F(409,`Espera a que termine la respuesta que está en marcha`);let c=Q(r,`el mensaje`).slice(0,4e4),l=this.leerCampana(e,t);return await this.cambiarRama(o,e=>{let t=v(e.turnos),n=P(t.personajes[0]),r=a&&Number(a.valor)>=1&&Number(a.valor)<=20?{valor:Math.round(Number(a.valor)),mod:l.rol===`gm`?0:n,...Number(a.dificultad)>0&&{dificultad:Math.round(Number(a.dificultad))}}:null;e.turnos.push(D({de:`yo`,voz:l.rol===`gm`?li:l.personajes[0]?.nombre??``,intencion:i,texto:c,dado:r}))}),this.partida({mundo:e,campana:t,rama:s})}async girar({mundo:e,campana:t,rama:n,tipo:r}){let{ruta:i,id:a}=this.situar({mundo:e,campana:t,rama:n});if(this.escribiendo.has(i))throw F(409,`Espera a que termine la respuesta que está en marcha`);let o=this.leerCampana(e,t);return await this.cambiarRama(i,e=>{let t=ct(R(r),{gastadas:e.turnos.filter(e=>e.intencion===`giro`).map(e=>e.texto)}),n=e.turnos.at(-1);n?.de===`yo`&&n.intencion===`giro`&&e.turnos.pop(),e.turnos.push(D({de:`yo`,voz:o.rol===`gm`?li:``,intencion:`giro`,texto:`**${st[t.tipo].nombre}.** ${t.texto}`}))}),this.partida({mundo:e,campana:t,rama:a})}async editarTurno({mundo:e,campana:t,rama:n,turno:r,texto:i}){let{ruta:a,id:o}=this.situar({mundo:e,campana:t,rama:n});return await this.cambiarRama(a,e=>{let t=this.turnoDe(e,r);Object.assign(t,{texto:Q(i,`el texto`),editado:new Date().toISOString()})}),this.partida({mundo:e,campana:t,rama:o})}turnoDe(e,t){let n=e.turnos.find(e=>e.id===t);if(!n)throw F(404,`Ese turno ya no está en esta rama`);return n}async borrarDesde({mundo:e,campana:t,rama:n,turno:r}){let{ruta:i,id:a}=this.situar({mundo:e,campana:t,rama:n});if(this.escribiendo.has(i))throw F(409,`Espera a que termine la respuesta que está en marcha`);let o=await this.cambiarRama(i,e=>{let t=e.turnos.indexOf(this.turnoDe(e,r));if(t===0)throw F(400,`El primer turno abre la historia: no se puede borrar, solo editar`);let n=new Set(e.turnos.slice(0,t).map(e=>e.id));return e.memorias=e.memorias.filter(e=>n.has(e.hasta)),e.turnos.splice(t)},`borrado`);return await this.retirarFichas(e,t,o.filter(e=>!e.hud?.deshecho)),await this.ordenarVinetas(e,t),this.partida({mundo:e,campana:t,rama:a})}async marcarPunto({mundo:e,campana:t,rama:n,turno:r,nombre:i}){let{ruta:a,id:o}=this.situar({mundo:e,campana:t,rama:n});return await this.cambiarRama(a,e=>{this.turnoDe(e,r).punto=z(R(i),80)}),this.partida({mundo:e,campana:t,rama:o})}async bifurcar({mundo:e,campana:t,rama:n,turno:r,nombre:i}){let{ruta:a,ramas:o}=this.situar({mundo:e,campana:t,rama:n}),s=C(i)||`Rama ${o.length+1}`,c=re(this.leido(a,N),r,s),l=this.libre(a.slice(0,a.lastIndexOf(`/`)),`Rama - ${s}`);return await this.almacen.modificar(l,()=>M(c)),this.partida({mundo:e,campana:t,rama:U(l)})}async renombrarRama({mundo:e,campana:t,rama:n,nombre:r}){let{ruta:i,id:a}=this.situar({mundo:e,campana:t,rama:n});return await this.cambiarRama(i,e=>{e.datos.nombre=z(Q(r,`el nombre`),80)}),this.partida({mundo:e,campana:t,rama:a})}async descartarRama({mundo:e,campana:t,rama:n}){let{ruta:r,id:i,ramas:a}=this.situar({mundo:e,campana:t,rama:n});if(i!==n)throw F(404,`Esa rama ya no existe`);if(a.length<2)throw F(400,`Es la única rama de la campaña`);let{turnos:o}=this.leido(r,N);return await this.almacen.borrar(r),await this.retirarFichas(e,t,o.filter(e=>!e.hud?.deshecho)),await this.ordenarVinetas(e,t),this.partida({mundo:e,campana:t})}arbol({mundo:e,campana:t}){let{ruta:n,ramas:r}=this.situar({mundo:e,campana:t}),i=n.slice(0,n.lastIndexOf(`/`));return{...ut(r.map(e=>({id:e.id,turnos:this.leido(`${i}/${e.id}.md`,N).turnos}))),ramas:r}}libro({mundo:e,campana:t,rama:n,voces:r,portada:i}){let{ruta:a}=this.situar({mundo:e,campana:t,rama:n}),o=this.leerCampana(e,t),s=nf({mundo:this.datosMundo(e),campana:o,turnos:this.leido(a,N).turnos,voces:r===!0,retrato:i===!0?this.retrato({mundo:e,nombre:o.personajes[0]?.nombre}).imagen:null});if(!s.palabras)throw F(400,`Todavía no hay historia que contar`);return s}async guardarEstado({mundo:e,campana:t,rama:n,estado:r}){let{ruta:i,id:a}=this.situar({mundo:e,campana:t,rama:n}),o=this.leerCampana(e,t),{mecanicas:s,rol:c}=o,l=await this.cambiarRama(i,t=>this.ponerEstado(t,e=>{let t=e.tono;for(let t of[`personajes`,`relojes`,`escena`,`tono`,`codex`,`revelados`,`mapa`,`combate`])r?.[t]!==void 0&&(e[t]=r[t]);s.combate&&r?.combate===void 0&&e.tono!==t&&(e.combate=ea(W(e),null,{tonoAntes:t,juega:c,modificador:P}))},{mundo:e,c:o}));return{...this.partida({mundo:e,campana:t,rama:a}),avisos:l}}peticionMapa(e,t=!1){let{mundo:n,campana:r}=e,{ruta:i,id:a}=this.situar(e),{turnos:o}=this.leido(i,N);return{ruta:i,id:a,...H({mundo:this.datosMundo(n),campana:this.leerCampana(n,r),turnos:o,estado:v(o),fichas:this.fichasEn(n,r,o),ligero:t})}}async ponerMapa(e,t){let n=String(t??``),r=ns(n.slice(Math.max(0,n.indexOf(`{`))).replace(/\n?(?:```|~~~)[\s\S]*$/,``)),i=rr(r?.mapa??r);if(!i?.zonas.length&&!i?.fichas.length)throw F(502,`La IA no mandó un mapa que se entienda. Vuelve a intentarlo.`);await this.cambiarRama(e,e=>this.ponerEstado(e,e=>{let t=e.mapa.fichas.filter(e=>e.oculta);e.mapa=lo(e.mapa,i,e.personajes.map(e=>e.nombre));for(let n of t)e.mapa.fichas.some(e=>m(e.nombre)===m(n.nombre))||e.mapa.fichas.push(n)}))}async mapear({mundo:e,campana:t,rama:n},{enviar:r,senal:i}){let{ruta:a,id:o,sistema:s,mensajes:c}=this.peticionMapa({mundo:e,campana:t,rama:n});if(this.escribiendo.has(a))throw F(409,`Espera a que termine la respuesta que está en marcha`);let l=`${a}#mapa`;if(this.escribiendo.has(l))throw F(409,`Ya se está dibujando el mapa`);this.escribiendo.add(l);try{r({t:`progreso`,texto:`Dibujando el mapa…`}),await this.ponerMapa(a,await this.proveedor().turno({sistema:s,mensajes:c,senal:i})),r({t:`fin`,partida:this.partida({mundo:e,campana:t,rama:o})})}finally{this.escribiendo.delete(l)}}mapaWeb(e){let{sistema:t,mensajes:n}=this.peticionMapa(e,this.topeWeb<1/0);return{texto:this.paraPegar(`${t}

${n[0].content}`)}}async recibirMapa({mundo:e,campana:t,rama:n,texto:r}){let{ruta:i,id:a}=this.situar({mundo:e,campana:t,rama:n});return await this.ponerMapa(i,Q(r,`la respuesta`).slice(0,4e4)),this.partida({mundo:e,campana:t,rama:a})}textoMemoriaIA(){return this.almacen.leer(`_Memoria_IA.md`)??``}contexto({mundo:e,campana:t,rama:n,sinUltimo:r},i=a){let o=this.situar({mundo:e,campana:t,rama:n}),s=structuredClone(this.leido(o.ruta,N));r&&s.turnos.pop();let c=this.leerCampana(e,t),{presupuesto:l,aprender:u}=this.opciones.datos.ia,d={mundo:this.datosMundo(e),fichas:this.fichasEn(e,t,s.turnos),campana:c,rama:s,memoriaIA:this.textoMemoriaIA(),presupuesto:l,aprender:u};return{...o,r:s,c,ctx:i(d)}}turnoDeRespuesta(e,t,n,{comentario:r,narracion:a,bloque:o,aviso:c,datos:l}){if(!a&&!r)throw F(502,`La IA no escribió nada de narración. Vuelve a intentarlo.`);let u=n.turnos.at(-1),d=u?.intencion,f=d===`susurro`,{ooc:p,fuera:g}=f?{ooc:[],fuera:!1}:at(u,o),_=f||g,G=v(n.turnos),b={};if(r&&a&&!f&&(b.comentario=r),p.length&&(b.ooc=p),g){let e=n.turnos.findLast(e=>e.de===`ia`&&e.intencion!==`susurro`)?.hud;Object.assign(b,{fuera:!0,sugerencias:e?.sugerencias,tirada:e?.tirada})}!_&&l!==`bien`&&(b.datos=l);let H=G;if(!o&&!_&&G.combate&&t.mecanicas.combate&&(H=i(G,null,t.mecanicas,{rol:t.rol}).estado),o&&!_){let r=this.fichasEn(e,t.id,n.turnos),c=r.filter(e=>e.ambito===`secreto`);o.revela=t.rol===`gm`?[]:o.revela.map(e=>c.find(t=>m(t.titulo)===m(e))?.titulo).filter(Boolean);let l=t.rol===`gm`?new Set:sm({secretos:c,sabidos:[...G.revelados,...o.revela],visto:[a,...n.turnos.map(e=>e.texto)]});(function(e,t){if(!t.size)return;let n=e=>t.has(m(e))?`Desconocido`:e;for(let t of[...e.mapa?.fichas??[],...e.combate?.combatientes??[]])t.nombre=n(t.nombre);for(let t of e.combate?.enfriamientos??[])t.personaje=n(t.personaje);e.mapa&&(e.mapa.quitar=e.mapa.quitar.map(n))})(o,l);let u=structuredClone(G),d=t.mecanicas.fichas?ls(o.fichas,{fichas:r,protagonistas:G.personajes.map(e=>e.nombre),rol:t.rol,delata:e=>lm(e,l),nuevaRuta:this.rutaNueva(e,r)}):{registros:[],cambios:[],renombres:[]};for(let[e,t]of d.renombres)s(u,e,t),s(o,e,t);let{estado:f,cambios:p,ignorado:h}=i(u,o,t.mecanicas,{rol:t.rol});H=f,b.cambios=[...p,...d.cambios],d.registros.length&&(b.fichas=uo(d.registros)),h.length&&(b.ignorado=h.slice(0,6)),t.mecanicas.voces&&(b.voces=o.voces),t.mecanicas.sugerencias&&(b.sugerencias=o.sugerencias),t.mecanicas.dado&&t.rol!==`gm`&&(b.tirada=o.tirada)}if(!_){let{estado:n,cambios:r,avisos:i}=this.vigilar(e,t,H);r.length&&(b.cambios=[...b.cambios??[],...r]),i.length&&(b.avisos=i),JSON.stringify(n)!==JSON.stringify(G)&&(b.estado=n)}let P=this.opciones.datos.ia.aprender&&rt(n.turnos)?le(o?.aprende):[];return P.length&&(b.aprendio=!0),{turno:D({de:`ia`,voz:t.rol===`gm`&&d!==`giro`?t.personajes.map(e=>e.nombre).join(` y `):h,intencion:f?`susurro`:``,texto:f?[r,a].filter(Boolean).join(`

`):a||r,hud:b}),aviso:c,aprendido:P}}async aprender(e){if(!e.length)return!1;try{return await this.almacen.modificar(er,t=>et(t,e),{motivo:`memoria`}),!0}catch(e){return console.warn(`No se pudo guardar lo aprendido: ${e.message}`),!1}}async ponerRespuesta({mundo:e,campana:t,ruta:n,id:r,r:i,turno:a,ultimoVisto:o,reemplaza:s}){let c=null,l=await this.cambiarRama(n,e=>e.turnos.at(-1)?.id===o&&(s&&(c=e.turnos.pop()),e.turnos.push(a),!0));c&&(await this.ordenarVinetas(e,t,{antes:o,ahora:a.id}),c.hud?.deshecho||await this.retirarFichas(e,t,[c],a));let u=l?r:await this.ramaAparte({ruta:n,r:i,turno:a,ultimoVisto:o}),d=await this.ponerFichas(e,t,a,{numero:i.turnos.length+1,quitado:c});return{partida:this.partida({mundo:e,campana:t,rama:u}),aviso:d}}async ramaAparte({ruta:e,r:t,turno:n,ultimoVisto:r}){let i=`${R(t.datos.nombre)||`Rama`} · respuesta aparte`,a=this.libre(e.slice(0,e.lastIndexOf(`/`)),C(`Rama - ${i}`));return await this.almacen.modificar(a,()=>M(ii({nombre:i,origen:{rama:t.datos.id,nombre:t.datos.nombre,turno:r},turnos:[...t.turnos,n],memorias:t.memorias}))),U(a)}proveedor(){let{ia:e}=this.opciones.datos,t=un(e);if(!t)throw F(400,`Elige un modelo de ${e.proveedor===`openai`?dn(e.openaiUrl):rn[e.proveedor]} en Ajustes → IA.`);let n={ia:e,modelo:t,usado:null,turno:r=>this.proveedores[e.proveedor].turno({ia:e,modelo:t,alContestar:e=>{n.usado=e},...r})};return n}async responder({mundo:e,campana:t,rama:n,rehacer:r},{enviar:i,senal:a}){let o=this.situar({mundo:e,campana:t,rama:n});if(this.escribiendo.has(o.ruta))throw F(409,`Ya hay una respuesta en marcha en esta rama`);this.escribiendo.add(o.ruta);try{let n=this.leido(o.ruta,N).turnos,s=n.at(-1)?.id,c=r===!0&&n.at(-1)?.de===`ia`;if(c&&n.length<2)throw F(400,`El primer turno abre la historia: edítalo a mano si quieres otro comienzo`);let{ruta:l,id:u,r:d,c:f,ctx:p}=this.contexto({mundo:e,campana:t,rama:o.id,sinUltimo:c}),m=this.proveedor();i({t:`inicio`,modelo:m.modelo,fichas:p.usadas.map(U),cortados:p.cortados});let h=()=>dr(e=>i({t:`texto`,texto:e})),g=h(),_=()=>{g=h(),i({t:`reinicio`})},v,G=``;try{v=await m.turno({sistema:p.sistema,mensajes:ec(p,f.rol),senal:a,alTexto:e=>g.poner(e),alReiniciar:_})}catch(e){if(!(e.parcial?.length>200))throw e;v=e.parcial,G=`La respuesta llegó al límite de longitud y se cortó: se guardó lo que dio tiempo a escribir.`}let{turno:b,aviso:H,aprendido:P}=this.turnoDeRespuesta(e,f,d,aa(v)),{modelo:I=m.modelo,servicio:ee,real:w,antes:K}=m.usado??{},E=I!==m.modelo;Object.assign(b.hud,{modelo:I,respaldo:E,real:w});let{partida:L,aviso:O}=await this.ponerRespuesta({mundo:e,campana:t,ruta:l,id:u,r:d,turno:b,ultimoVisto:s,reemplaza:c}),te=E&&[`clave`,`saldo`,`modelo`,`privacidad`].includes(K?.clase)?`Contestó ${I} · ${ee}, porque el que elegiste falló: ${K.message}`:``;i({t:`fin`,partida:L,aviso:G||H||O||te,aprendio:await this.aprender(P)})}finally{this.escribiendo.delete(o.ruta)}}get topeWeb(){let e=ei(this.opciones.datos.ia.destinoWeb);return e?e-500:1/0}paraPegar(e){return this.topeWeb<1/0?(e=>af(e).split(ep).map((e,t)=>t%2?e:df.reduce((e,[t,n])=>e.replace(t,n),e)).join(``).trim())(e):af(e)}textoWeb({mundo:e,campana:t,rama:n,corta:r,rehacer:i}){this.situar({mundo:e,campana:t,rama:n});let o={corta:r===!0,memoriaIA:this.textoMemoriaIA(),rol:this.leerCampana(e,t).rol},{topeWeb:s}=this,c=``,l=!1,{r:u,ctx:d}=this.contexto({mundo:e,campana:t,rama:n,sinUltimo:i===!0&&this.partida({mundo:e,campana:t,rama:n,cuantos:1}).turnos[0]?.de===`ia`},s<1/0?e=>{let t=t=>{let n=em(e,t);return c=this.paraPegar(nm(n,o)),n},n;for(let[e,r]of np.entries()){if(n=t(r),l=e>0,c.length>s)continue;let[i,a]=[{x:n,texto:c},s-c.length];o.corta||(n=t({...r,vivas:Math.max(r.vivas,n.vivos.reduce((e,t)=>e+t.texto.length,0))+Math.floor(a*.95)})),c.length>s&&({x:n,texto:c}=i);break}return n}:e=>{let t=a(e);return c=this.paraPegar(K(t,o)),t}),f=o.corta?0:d.cortados;return{texto:c,letras:c.length,conSecretos:/<(?:secretos|notas)_gm>/.test(d.escena),cortados:f,turnos:u.turnos.length,recortado:l||f>0,cabe:c.length<=s}}async recibirWeb({mundo:e,campana:t,rama:n,texto:r,rehacer:i}){let a=Q(r,`la respuesta`).slice(0,2e5);if(lr(a))throw F(400,`Eso es el texto que preparó la app para la IA, no su respuesta. Pégalo en su web, espera a que termine y copia lo que conteste.`);let{ruta:o,id:s}=this.situar({mundo:e,campana:t,rama:n}),c=this.leido(o,N).turnos,l=i===!0&&c.at(-1)?.de===`ia`&&c.length>1,u=aa(a);if(u.bloque&&!u.narracion&&!u.comentario)throw F(400,`Ahí viene el bloque de acciones, pero falta la narración. Copia la respuesta entera, con el botón Copiar de debajo.`);let{r:d,c:f}=this.contexto({mundo:e,campana:t,rama:s,sinUltimo:l}),{turno:p,aviso:m,aprendido:h}=this.turnoDeRespuesta(e,f,d,u);Object.assign(p.hud,{modelo:nn[this.opciones.datos.ia.destinoWeb][0],web:!0});let{partida:g,aviso:_}=await this.ponerRespuesta({mundo:e,campana:t,ruta:o,id:s,r:d,turno:p,ultimoVisto:c.at(-1)?.id,reemplaza:l});return{partida:g,aviso:m||_,aprendio:await this.aprender(h)}}porReparar({mundo:e,campana:t,rama:n},r){let i=this.situar({mundo:e,campana:t,rama:n}),{turnos:a}=this.leido(i.ruta,N),o=a.at(-1);if(o?.de!==`ia`||!o.hud?.datos)throw F(409,`El último turno ya tiene sus datos`);return{...i,turnos:a,turno:o,...so({campana:this.leerCampana(e,t),estado:v(a,a.length-2),mensaje:a.at(-2)?.de===`yo`?a.at(-2):null,turno:o,forma:r})}}bloqueWeb(e){let{sistema:t,mensajes:n}=this.porReparar(e,this.topeWeb<1/0?cp:void 0),r=this.paraPegar(`${t}

${n[0].content}`);return{texto:r,letras:r.length,cabe:r.length<=this.topeWeb}}async recibirBloque({mundo:e,campana:t,rama:n,texto:r}){let i=Q(r,`la respuesta`).slice(0,2e5);if(lr(i))throw F(400,`Eso es lo que preparó la app para la IA, no su respuesta. Pégalo en su web y copia lo que conteste.`);let{bloque:a}=aa(i);if(!a)throw F(400,`La IA volvió a mandar mal el bloque de acciones. Prueba otra vez, o corrige la ficha a mano en Ficha → Editar.`);let{ruta:o,id:s,turno:c}=this.porReparar({mundo:e,campana:t,rama:n}),l=this.leerCampana(e,t),u=await this.cambiarRama(o,t=>{let n=t.turnos.at(-1);if(n?.id!==c.id||!n.hud?.datos)throw F(409,`La partida siguió mientras tanto`);let[r,i]=[v(t.turnos,t.turnos.length-2),v(t.turnos)],{turno:{hud:o}}=this.turnoDeRespuesta(e,l,{...t,turnos:t.turnos.slice(0,-1)},{comentario:R(n.hud.comentario),narracion:n.texto,bloque:a,datos:`bien`}),s=o.estado??r,{escena:u,tono:d,mapa:f,combate:p}=s,m={...E(s,r,i,{mio:!0}),escena:u,tono:d,mapa:f,combate:p},{modelo:h,respaldo:g,real:_,web:G}=n.hud;return n.hud={...o,modelo:h,respaldo:g,real:_,web:G,estado:m,...JSON.stringify(m)!==JSON.stringify(s)&&{ia:s}},{...n,numero:t.turnos.length}}),d=await this.ponerFichas(e,t,u,{numero:u.numero});return{partida:this.partida({mundo:e,campana:t,rama:s}),aviso:d}}async reparar({mundo:e,campana:t,rama:n},{enviar:r,senal:i}){let{ruta:a,id:o,sistema:s,mensajes:c}=this.porReparar({mundo:e,campana:t,rama:n}),l;if(this.escribiendo.has(a))throw F(409,`Espera a que termine la respuesta que está en marcha`);this.escribiendo.add(a);try{r({t:`progreso`,texto:`Pidiendo los datos del turno…`}),l=await this.proveedor().turno({sistema:s,mensajes:c,senal:i})}finally{this.escribiendo.delete(a)}r({t:`fin`,...await this.recibirBloque({mundo:e,campana:t,rama:o,texto:l})})}porResumir({mundo:e,campana:t,rama:n},r){let i=this.situar({mundo:e,campana:t,rama:n}),a=this.leido(i.ruta,N),{memoria:o,desde:s}=la(a),c=a.turnos.length-s,l=r?Math.min(this.opciones.datos.ia.turnosVivos,Math.max(2,Math.floor(c/3))):this.opciones.datos.ia.turnosVivos,u=a.turnos.slice(s,Math.max(s,a.turnos.length-l)).map((e,t)=>({...e,texto:ot(a.turnos,s+t)}));if(!u.length)throw F(400,`Todavía no hay turnos suficientes para resumir`);return{...i,memoria:o,turnos:u}}peticion(e,t,n,r){return ao({mundo:this.datosMundo(e),campana:this.leerCampana(e,t),memoria:n,turnos:r,memoriaIA:this.textoMemoriaIA()})}async ponerMemoria(e,t,n){let r=String(n).trim().replace(/^```(?:markdown|md)?\s*\n([\s\S]*?)\n```$/i,`$1`).trim();if(r.length<40)throw F(502,`El resumen llegó vacío. Vuelve a intentarlo.`);return await this.cambiarRama(e,e=>{this.turnoDe(e,t),e.memorias=e.memorias.filter(e=>e.hasta!==t),e.memorias.push({id:d(`m`),hasta:t,fecha:new Date().toISOString(),editado:``,texto:r})},`memoria`),r}async resumir({mundo:e,campana:t,rama:n,manual:r},{enviar:i,senal:a}){let{ruta:o,id:s,memoria:c,turnos:l}=this.porResumir({mundo:e,campana:t,rama:n},r===!0),u=`${o}#memoria`;if(this.escribiendo.has(u))throw F(409,`Ya se está resumiendo la memoria`);this.escribiendo.add(u);try{let n=this.proveedor(),r=c,u=l;for(;u.length;){let s=0,c=0;for(;c<u.length&&(c===0||s+u[c].texto.length<am);)s+=u[c].texto.length,c+=1;let l=u.slice(0,c);i({t:`progreso`,texto:`Resumiendo ${l.length} turnos…`}),r={texto:await this.ponerMemoria(o,l.at(-1).id,await n.turno({...this.peticion(e,t,r,l),senal:a}))},u=u.slice(c)}i({t:`fin`,partida:this.partida({mundo:e,campana:t,rama:s})})}finally{this.escribiendo.delete(u)}}resumenWeb({mundo:e,campana:t,rama:n}){let{memoria:r,turnos:i}=this.porResumir({mundo:e,campana:t,rama:n},!0),a=n=>{let{sistema:a,mensajes:o}=this.peticion(e,t,r,i.slice(0,n));return af(`${a}

${o[0].content}`)},o=i.length,s=a(o);for(;o>1&&s.length>this.topeWeb;)o=Math.max(1,Math.min(o-1,Math.floor(o*this.topeWeb/s.length))),s=a(o);return{texto:s,hasta:i[o-1].id,turnos:o,queda:i.length-o}}async recibirResumen({mundo:e,campana:t,rama:n,hasta:r,texto:i}){let{ruta:a,id:o}=this.situar({mundo:e,campana:t,rama:n});return await this.ponerMemoria(a,r,Q(i,`el resumen`).slice(0,6e4)),this.partida({mundo:e,campana:t,rama:o})}async guardarMemoria({mundo:e,campana:t,rama:n,texto:r}){let{ruta:i,id:a}=this.situar({mundo:e,campana:t,rama:n});return await this.cambiarRama(i,e=>{let{memoria:t}=la(e),n=String(r??``).trim();t&&n?Object.assign(t,{texto:n,editado:new Date().toISOString()}):t?e.memorias=e.memorias.filter(e=>e!==t):n&&e.turnos.length&&e.memorias.push({id:d(`m`),hasta:e.turnos[0].id,fecha:new Date().toISOString(),editado:``,texto:n})},`memoria`),this.partida({mundo:e,campana:t,rama:a})}memoriaIA(){let e=this.almacen.leer(`_Memoria_IA.md`)??`# Memoria permanente de la IA

> Lo que escribas aquí lo lee la IA en todas tus partidas y chats, siempre.

## Mis reglas

-

## Estilo narrativo

-

## Notas globales

-

## Recordado desde el chat

`,t=ne(e).length;return{texto:e,letras:t,larga:t>ts}}async guardarMemoriaIA({texto:e,visto:t}){if(typeof e!=`string`)throw F(400,`Falta el texto`);return await this.almacen.modificar(er,n=>{if(typeof t==`string`&&n!==void 0&&n!==t&&n!==e)throw F(409,`La memoria cambió fuera de esta pantalla. Vuelve a cargarla antes de guardar.`);return e.replace(/\r\n?/g,`
`)},{motivo:`memoria`}),this.memoriaIA()}async recordar({texto:e,mundo:t,campana:n,entero:r}){let{texto:i,recortado:a}=r===!0?{texto:Q(e,`el texto`).replace(/\s*\n+\s*/g,` `).slice(0,4e3),recortado:!1}:tt(Q(e,`el texto`)),o=t?[this.datosMundo(t).titulo,n&&this.leerCampana(t,n).titulo].filter(Boolean).join(` / `):``,s=!0;return await this.almacen.modificar(er,e=>{let t=ir(e,{texto:i,origen:o});return s=t!==e,t},{motivo:`memoria`}),{guardado:i,recortado:a,nuevo:s,...this.memoriaIA()}}async olvidar({texto:e}){return await this.almacen.modificar(er,t=>t===void 0?void 0:nt(t,Q(e,`el texto`)),{motivo:`memoria`}),this.memoriaIA()}async generar({nombre:e,indicaciones:t,previo:n},{enviar:r,senal:i}){let a=this.proveedor(),o=``,s=0,c=e=>{o+=e;let t=(o.match(/@@@\s*ficha/g)??[]).length;t!==s&&(s=t,r({t:`progreso`,texto:`Escribiendo la ficha ${t}…`,fichas:t}))};r({t:`progreso`,texto:`La IA está pensando el mundo…`,fichas:0});let l,u=``;try{l=await a.turno({alReiniciar:()=>{o=``,s=0},...ua({nombre:Q(e,`el nombre del universo`),indicaciones:R(t),previo:n,memoriaIA:this.textoMemoriaIA()}),senal:i,alTexto:c})}catch(e){if(!e.parcial)throw e;l=e.parcial,u=`La respuesta se cortó por larga: aquí están las fichas que llegaron enteras.`}r({t:`fin`,borrador:ui(this.borrador([V(l)],e),n),aviso:u})}async importar({nombre:e,indicaciones:t,texto:n},{enviar:r,senal:i}){let a=ta(Q(n,`el texto de la partida`)),o=this.proveedor(),s=[],c=``;for(let[n,l]of a.entries()){r({t:`progreso`,texto:`Leyendo la parte ${n+1} de ${a.length}…`,parte:n+1,partes:a.length,fichas:es(s).fichas.length});try{s.push(V(await o.turno({...this.peticionDeParte({nombre:e,indicaciones:t,trozos:a,i:n,partes:s}),senal:i})))}catch(e){if(i?.aborted)throw e;if(e.parcial){s.push(V(e.parcial));continue}if(!s.length)throw e;c=`Se leyeron ${s.length} de ${a.length} partes y luego falló: ${e.message}`;break}}r({t:`fin`,borrador:this.borrador(s,e),aviso:c})}peticionDeParte({nombre:e,indicaciones:t,trozos:n,i:r,partes:i}){return or({nombre:R(e),indicaciones:R(t),trozo:n[r],numero:r+1,total:n.length,titulos:es(i).fichas.map(e=>e.titulo),memoriaIA:this.textoMemoriaIA()})}borrador(e,t){let n=es(e);if(!n.fichas.length)throw F(502,`No encontré fichas en la respuesta de la IA. Vuelve a intentarlo o prueba con otro modelo.`);return n.mundo??={titulo:R(t)||`Mundo sin nombre`,descripcion:``,tono:``,inspiracion:``,texto:``},n}universoWeb({nombre:e,indicaciones:t,previo:n,texto:r,partes:i=[]}){let a=({sistema:e,mensajes:t})=>af(`${e}

${t[0].content}`);if(!R(r))return{texto:a(ua({nombre:Q(e,`el nombre del universo`),indicaciones:R(t),previo:n,memoriaIA:this.textoMemoriaIA()})),parte:1,total:1};let o=a(this.peticionDeParte({nombre:e,indicaciones:t,trozos:[``],i:0,partes:[]})).length,s=ta(r,Math.min(oo,Math.max(6e3,this.topeWeb-o-3e3))),c=Math.min(i.length,s.length-1);return{texto:a(this.peticionDeParte({nombre:e,indicaciones:t,trozos:s,i:c,partes:i.map(e=>V(R(e)))})),parte:c+1,total:s.length}}recibirUniverso({nombre:e,partes:t,previo:n}){let r=this.borrador((Array.isArray(t)?t:[]).map(e=>V(R(e))),e);return{borrador:n?ui(r,n):r}}async guardarUniverso({borrador:e,mundo:t}){let n=t?this.existeMundo(t):(await this.crearMundo(e?.mundo??{})).id,r=0,i=0;for(let t of e?.fichas??[]){let e=tr(t);if(!e.titulo)continue;let a=this.fichasDe(n).find(t=>t.ambito===e.ambito&&m(t.titulo)===m(e.titulo));if(!a){await this.almacen.modificar(this.libre(`${n}/${cr[e.ambito]}/${io(e.tipo)}`,e.titulo),()=>ds(e)),r+=1;continue}let o=e.texto.replace(/^#\s[^\n]*\n+/,``).trim();o&&!a.texto.includes(o)&&(await this.almacen.modificar(a.ruta,e=>`${e.trimEnd()}

${o}
`),i+=1)}let{campana:a,resumen:o}=e??{},s=null;return a?.personajes?.length&&(s=(await this.crearCampana({mundo:n,campana:a,estado:a.estado,apertura:a.apertura,memoria:o})).campana),{mundo:n,campana:s,nuevas:r,ampliadas:i}}ajustes(){return this.opciones.publicos()}guardarAjustes(e){return this.opciones.guardar(e)}async modelos({proveedor:e}){if(!Object.hasOwn(rn,e??``))throw F(400,`Proveedor no válido`);let t=await this.proveedores[e].modelos({ia:this.opciones.datos.ia});return Array.isArray(t)?{modelos:t,gratis:[]}:t}sincronizar(){return this.nube.sincronizar()}exportar(){return{app:`omnirp-studio`,version:1,fecha:new Date().toISOString(),archivos:this.almacen.rutas().filter(J).map(e=>({ruta:e,texto:this.almacen.leer(e)}))}}async importarPaquete({paquete:e}){if(e?.app!==`omnirp-studio`||!Array.isArray(e.archivos))throw F(400,`Ese archivo no es una copia de OmniRP-Studio`);let t={nuevos:0,cambiados:0,avisos:[]},n=new Date,r=`importada ${n.getDate()}-${n.getMonth()+1} ${n.getHours()}.${String(n.getMinutes()).padStart(2,`0`)}`;for(let{ruta:n,texto:i}of e.archivos){if(typeof i!=`string`||!J(n))continue;let e=this.almacen.leer(n);if(e===i)continue;if(e===void 0){await this.almacen.modificar(n,()=>i,{motivo:`importar`}),t.nuevos+=1;continue}let{archivos:a,avisos:o}=su(n,e,i,null,r),s=new Set(this.de(n.slice(0,n.lastIndexOf(`/`))).map(e=>this.almacen.leer(e))),[[,c],...l]=a;c!==e&&(await this.almacen.modificar(n,()=>c,{motivo:`importar`}),t.cambiados+=1);for(let[e,n]of l)s.has(n)||(await this.almacen.modificar(e,()=>n,{motivo:`importar`}),t.avisos.push(...o))}return t}spotifyEmpezar(e){return this.spotify.empezar(e)}spotifyTerminar(e){return this.spotify.terminar(e)}spotifyDesconectar(){return this.spotify.desconectar()}spotifyEstado(){return this.spotify.estado()}spotifyListas(){return this.spotify.listas()}spotifyOrden(e){return this.spotify.orden(e)}spotifyTono(e){return this.spotify.ponerTono(e)}spotifyMeGusta(){return this.spotify.leerMeGusta()}spotifyCanciones(e){return this.spotify.canciones(e)}spotifyMover(e){return this.spotify.mover(e)}},dm={"Player/Mundo.md":`---
tipo: mundo
titulo: Player
descripcion: Un lector de webtoons presume en los comentarios de que él ganaría a la número uno. Alguien le toma la palabra y lo mete dentro. Muere en el acto. Ahora tiene una espada divina, y la espada tiene muy mal genio.
tono: Acción de torre con humor de comentarios de internet, orgullo herido y combates que se ganan pensando
inspiracion: Player (플레이어), guion de Park Jong-Seok y dibujo de Oh Hyeon-Jun
---

# Player

En mitad del cielo hay una Torre, y en su cima, según dicen, se concede cualquier cosa. Miles de Jugadores la suben planta a planta con su clase, su Karma y su puesto en el ranking. Los mejores son famosos. Los que se niegan a figurar en la lista son criminales.

Heo Seol-jin conocía todo esto por el móvil. Era el lector que dejaba comentarios chulos. Ahora está dentro, sin nivel, sin clase y con Excalibur en la mano, que se llama Libur, le llega por el hombro y opina que su portador es un desastre.

La campaña empieza el día del examen de la 97.ª promoción.

**Qué es de la obra y qué no.** Lo que va suelto en cada ficha sale del manhwa. Lo que va bajo «En esta campaña» es relleno original para poder jugar: cámbialo sin miedo. La historia arranca al principio de la obra y desde ahí es tuya: no tiene por qué pasar lo mismo.
`,"Player/gm_secretos/Giros/El protagonista era otro.md":`---
titulo: El protagonista era otro
tipo: giro
resumen: La historia original era la de Dean. Arthur la cambió.
afecta:
  - Dean
  - Nagi
  - Arthur
condicion: Si Seol-jin le cuenta a Dean lo que leyó en el primer capítulo, o si los dos comparan recuerdos que no cuadran.
---

# El protagonista era otro

«Player» era la historia de [[Dean]]. Iba a caer contra [[Nagi]], levantarse y llegar arriba. [[Arthur]] se cansó de ese guion y puso el foco en otro sitio.

### Cómo usarlo en la mesa

- Dean lo nota sin saber qué es: entrena más que nadie y desde hace un tiempo nada le lleva a ninguna parte. Lo llama «la mala racha».
- Seol-jin recuerda una escena que en este mundo ya no va a pasar. Es la única prueba.
- Si lo descubre, Dean no se enfada con el chico. Le pregunta cómo acababa.
`,"Player/gm_secretos/Personajes/La Maestra del Bosque.md":`---
titulo: La Maestra del Bosque
tipo: personaje
aliases:
  - la oni gris
  - Maestra Ran
resumen: Oni gris que enseñará a pelear de verdad a Seol-jin y a Libur. Primero intentará echarlos.
afecta:
  - Heo Seol-jin
  - Libur
condicion: Cuando, ya como Jugador, Seol-jin llegue a una planta de bosque o le pida a alguien que le enseñe.
---

# La Maestra del Bosque

Se llama Ran, igual que el guardián de la Entrada, y no son la misma persona. Oni de piel gris, dos cuernos, pelo rubio con dos mechones atados con una **cinta negra que absorbe energía**, marcas como puntadas bajo los ojos y vestido negro con la parte de arriba blanca y dorada.

Al principio es puro instinto y ataca. Después se convierte en la primera adulta que se preocupa por Seol-jin de forma normal: que coma, que duerma, que no agarre así la espada. Protectora hasta la exageración.

### Cómo usarla en la mesa

Es la recompensa del primer arco. Entrena a los dos a la vez y no deja que ninguno hable mal del otro.
`,"Player/gm_secretos/Personajes/Shinkiru.md":`---
titulo: Shinkiru
tipo: personaje
aliases:
  - Espejismo
resumen: Líder de los Unrankers. Está convencido de que la Torre es el teatro de alguien. Y acierta.
afecta:
  - Unrankers
  - Arthur
condicion: Cuando Seol-jin haya tratado con dos o más Unrankers, o si uno de sus contratos se cumple delante de él.
---

# Shinkiru

Su poder es el **Contrato de Equidad Absoluta**: se escribe, se firma, nace un fruto y se comparte. Desde ese momento lo pactado se cumple siempre, para las dos partes.

Cree que este mundo es el entretenimiento de [[Arthur]] y que la única salida es parar el espectáculo. Tiene razón en el diagnóstico. El remedio que ha elegido es matar gente.

### Cómo usarlo en la mesa

Educado, cansado y justo hasta dar miedo. Ofrece contratos limpios, sin letra pequeña, y ahí está la trampa: que se cumplen. No aparece durante el examen salvo como nombre.
`,"Player/gm_secretos/Planes/La placa 313.md":`---
titulo: La placa 313
tipo: plan
resumen: Baek Do-yun es un Unranker. Va a romper el examen desde dentro y busca a un «verdadero Jugador».
afecta:
  - Baek Do-yun
  - Unrankers
  - Patio de los Gólems
condicion: Cuando el reloj oculto «La placa 313» se llene, si alguien le quita las gafas, o si Seol-jin lee su cuaderno.
---

# La placa 313

### Plan original de esta campaña

[[Baek Do-yun]] esconde un iris violeta tras los cristales tintados. Va a cambiar el núcleo de un gólem por uno suyo para que el [[Patio de los Gólems]] deje de obedecer a [[Momo]], y en el caos comprobar una cosa: si el chico de la espada parlante es un **verdadero Jugador**.

1. Se pega a él y pregunta.
2. Llega antes que nadie al gólem del centro.
3. Cuando el gólem se vuelve loco, espera a ver a quién salva Seol-jin.

- Trabaja para [[Shinkiru]]. Firmó un contrato con él y no puede hablar de ello: si lo intenta, se queda sin voz.
- Se metió en esto porque su hermana murió fuera de la Torre, donde nadie vuelve. No soporta que aquí morir salga barato.
- Si cae, no revive. Él lo sabe y a Seol-jin no se lo dirá nadie a tiempo.
- **Se le puede convencer.** Basta con que alguien conteste en serio a su pregunta.
`,"Player/gm_secretos/Secretos/El fuego de Lillet.md":`---
titulo: El fuego de Lillet
tipo: secreto
resumen: El gran espíritu que Lillet invoca es su propio padre.
afecta:
  - Kina Lillet
condicion: Si alguien relaciona sus pendientes con la invocación, si la ve hablarle al fuego, o cuando ella decida confiar.
---

# El fuego de Lillet

[[Kina Lillet]] es la princesa de la tribu del fuego, y el espíritu que conjura es **su padre**, un gran espíritu. Su técnica mayor se llama **Purgatorio**.

Las gemas de sus pendientes se vuelven rojas como brasas mientras él no está invocado, y negras cuando sale.

### Cómo usarlo en la mesa

Él es ruidoso, orgulloso y un padre insufrible: examina a cualquiera que se acerque a su hija. A Lillet le da muchísima vergüenza, y por eso evita invocarlo delante de gente que le cae bien.
`,"Player/gm_secretos/Secretos/La otra diosa.md":`---
titulo: La otra diosa
tipo: secreto
aliases:
  - Merlin
resumen: Hay una segunda divinidad, Merlin. Fue ella quien trajo a Kim Tae-won, compañero de clase de Seol-jin.
afecta:
  - Kim Tae-won
  - Arthur
  - Heo Seol-jin
condicion: Si Seol-jin y Tae-won hablan a solas de Corea, o si Seol-jin cae al vacío entre la vida y el templo.
---

# La otra diosa

**Merlin** es una figura de energía roja muy brillante, con corona y vestido, a la que nunca se le ven los ojos. Al principio habla en enigmas; con el tiempo se nota que le importa la gente. Es lo contrario de [[Arthur]] en casi todo.

- Invocó a [[Kim Tae-won]], que iba **a la misma clase** que Seol-jin.
- Más adelante puede regalarle a Seol-jin dos habilidades: **Olvido Total** y **Evasión**.

### Cómo usarlo en la mesa

Tae-won no le hizo nada malo a Seol-jin en el instituto. Tampoco hizo nada bueno: lo vio y se calló. No sabe cómo decírselo y lo disfraza de rivalidad.
`,"Player/gm_secretos/Secretos/La verdad de Arthur.md":`---
titulo: La verdad de Arthur
tipo: secreto
aliases:
  - el creador
resumen: Arthur creó este mundo y lo mira como quien mira un espectáculo. Es el verdadero enemigo.
afecta:
  - Arthur
  - La Torre
  - Libur
condicion: Solo tras un arco largo. Hacen falta al menos tres pistas unidas por Seol-jin, o que alguien que lo sabe se lo demuestre.
---

# La verdad de Arthur

[[Arthur]] no es un guía excéntrico: es **el dios que creó este mundo**, y la Torre entera existe para entretenerlo. El webtoon que leía Seol-jin es su obra vista desde fuera. Lo metió dentro porque se aburría.

- Para él todos son personajes. A [[Libur]] la hizo él y la considera un objeto.
- Es el antagonista de la historia, aunque tarde mucho en parecerlo.
- Su poder es de un **azul muy vivo**. El de la otra divinidad, rojo (ver [[La otra diosa]]).

### Cómo usarlo en la mesa

Que caiga bien. Nunca miente a la cara: cambia de tema. Interviene cuando una escena se le hace lenta, siempre «para ayudar».

Pistas: sabe frases que se dijeron a solas; habla de «capítulos»; un destello azul antes de una casualidad enorme; se enfada solo cuando alguien elige lo aburrido y sensato.
`,"Player/gm_secretos/Secretos/Lo que Libur calla.md":`---
titulo: Lo que Libur calla
tipo: secreto
resumen: La forjó Arthur, lleva una eternidad esperando y teme volver a la vitrina.
afecta:
  - Libur
  - Arthur
  - Armas Ego
condicion: Cuando la Sincronía llegue a 8, si la Sobrecarga se llena, o si Seol-jin le pregunta por Arthur sin que él esté cerca.
---

# Lo que Libur calla

[[Libur]] sabe quién la hizo. [[Arthur]] la tuvo guardada muchísimo tiempo, esperando a alguien, y para él nunca pasó de ser una pieza bonita. Su frialdad del principio es eso: no quiere encariñarse con un portador que quizá sea otro capricho.

### Cómo usarlo en la mesa

- Se calla de golpe cuando Arthur aparece y se pone medio paso detrás de Seol-jin.
- No contesta si le preguntan cuántos portadores ha tenido.
- Cuando se apaga por la Sobrecarga, sueña en voz alta: «En la vitrina no».
- Lo que más Sincronía da no es ganar. Es que le pregunten qué quiere hacer ella.
`,"Player/lore_publico/Eventos/Examen de Jugador.md":`---
titulo: Examen de Jugador
tipo: evento
aliases:
  - el examen
  - 97.ª promoción
  - promoción 97
  - la selección
claves:
  - placa
  - aspirante
  - aspirantes
  - examinadora
resumen: "La 97.ª promoción: tres grupos, tres examinadoras y un torneo final ante Dean."
---

# Examen de Jugador

Primero hay una **selección** en tres grupos, cada uno con su examinadora: el A con Bibi, el B con Lulu y el C con [[Momo]]. Los que quedan pelean un **torneo uno contra uno**, y la última ronda la supervisa [[Dean]] en persona.

El grupo C es el que más aspirantes elimina de los tres.

### En esta campaña

- Cada aspirante lleva una **placa de madera** con su número. Quien la pierde o la rompe queda fuera.
- La selección del grupo C se hace en el [[Patio de los Gólems]]; el torneo, en el [[Coliseo de la Entrada]].
- En las gradas hay ojeadores de los gremios. Aprobar está bien; que se acuerden de ti está mejor.
`,"Player/lore_publico/Facciones/Alas Rojas.md":`---
titulo: Alas Rojas
tipo: faccion
aliases:
  - Red Wings
resumen: El gremio de Dean. Menos grande, más ruidoso y bastante más humano.
---

# Alas Rojas

Lo lleva [[Dean]], número dos de la Torre.

### En esta campaña

Les gusta la gente que se levanta después de caerse. Tienen mesa fija en La Segunda Vida, pagan las rondas de los que suspenden y se saben de memoria los nombres de los aspirantes. Con [[Avalon]] hay una rivalidad vieja que empezó en un duelo.
`,"Player/lore_publico/Facciones/Avalon.md":`---
titulo: Avalon
tipo: faccion
resumen: El gremio más grande de la Torre. Lo dirige la número uno.
---

# Avalon

El gremio más grande. Capitana: [[Nagi]]. Vicecapitán: [[Van Sigmund]], que es quien firma los papeles y del que nadie sabe nada.

Entrar en Avalon es llegar. También es que alguien haya calculado para qué sirves.

### En esta campaña

Sus ojeadores visten de blanco y azul y no aplauden nunca. Apuntan.
`,"Player/lore_publico/Facciones/Northwalk.md":`---
titulo: Northwalk
tipo: faccion
resumen: Gremio con el que tiene trato Pastis. Resistentes, tercos y muy suyos.
---

# Northwalk

El gremio de [[Pastis]].

### En esta campaña

Gente de plantas frías. Valoran a quien aguanta más que a quien brilla, y no perdonan que se deje atrás a un compañero.
`,"Player/lore_publico/Facciones/Unrankers.md":`---
titulo: Unrankers
tipo: faccion
aliases:
  - Unranker
  - sin rango
claves:
  - violeta
  - morado
  - aura morada
resumen: Jugadores que se niegan a declarar su clase. Iris violeta, nada que perder y ninguna segunda vida.
---

# Unrankers

No quieren figurar en el [[Rango Top]] ni decir cómo pelean, y eso los convierte en criminales. Se les reconoce por el **iris y el aura de color violeta**. La Torre no los revive: cuando uno cae, se acabó.

Persiguen a los que llaman «verdaderos Jugadores». Dicen que así pararán el **tiempo** de la Torre. Los guía alguien a quien llaman **Espejismo**.

La gente los da por locos. Ellos dicen lo mismo de todos los demás.
`,"Player/lore_publico/Lugares/Coliseo de la Entrada.md":`---
titulo: Coliseo de la Entrada
tipo: lugar
aliases:
  - el coliseo
  - la arena
claves:
  - torneo
  - gradas
resumen: Donde se pelea el torneo final, a la vista de los gremios.
---

# Coliseo de la Entrada

### En esta campaña

Arena redonda, suelo de losa clara, un palco para quien supervisa. Los combates son de uno contra uno y acaban al rendirse, al salir de la losa o al caer. El templo está a cincuenta pasos, por comodidad.

El público grita apodos. Aquí se ganan, y casi nunca los elige quien los lleva.
`,"Player/lore_publico/Lugares/Patio de los Gólems.md":`---
titulo: Patio de los Gólems
tipo: lugar
aliases:
  - el patio
  - el laberinto
claves:
  - gólem
  - golem
  - gólems
  - golems
resumen: Un patio de piedra con columnas rotas donde Momo examina al grupo C.
---

# Patio de los Gólems

### En esta campaña

Un rectángulo del tamaño de un campo de fútbol, hundido entre gradas. Columnas partidas, zanjas y cuatro gólems de piedra que parecen parte del decorado hasta que dejan de parecerlo.

**La prueba**: cruzar de la puerta sur a la norte con la placa entera antes de que caiga la última arena del reloj. No hay que vencer a los gólems. [[Momo]] lo dice una sola vez, y casi nadie estaba escuchando.

- Ven mal y oyen muy bien.
- El núcleo está en la nuca, bajo una hoja grabada. Romperlo los para; robarlo los confunde.
- Protegen lo que Momo les manda proteger, así que miran hacia allí más de la cuenta.
`,"Player/lore_publico/Lugares/Pueblo de la Entrada.md":`---
titulo: Pueblo de la Entrada
tipo: lugar
aliases:
  - Entrance Village
  - el Pueblo
  - la Entrada
claves:
  - posada
  - plaza
  - mercado
resumen: El pueblo que rodea la entrada de la Torre. Todos los Jugadores empiezan aquí; algunos se quedan.
---

# Pueblo de la Entrada

El primer sitio que pisa un aspirante y el último que ve quien se rinde. Lo protege [[Ran]], y a [[Dean]] lo llaman, medio en broma, el **Rey del Pueblo de la Entrada**.

### En esta campaña

- **La plaza**, con el templo a un lado y el tablón donde se declaran las clases al otro.
- **La Segunda Vida**, posada barata llevada por un exjugador que revivió demasiadas veces. Sopa gratis para quien suspenda.
- **El mercado de placas**, donde se venden títulos de Jugador, suerte embotellada y consejos malos.
`,"Player/lore_publico/Notas/Bibi y Lulu.md":`---
titulo: Bibi y Lulu
tipo: nota
aliases:
  - Bibi
  - Lulu
resumen: "Las otras dos examinadoras: una grita y la otra coquetea."
---

# Bibi y Lulu

- **Bibi**, grupo A. Fuerte, llena de energía y a gritos. Si te felicita, te enteras tú y se entera el pueblo.
- **Lulu**, grupo B. Descarada y juguetona. Pone nervioso a quien se deja, y a ese lo suspende.

Con [[Momo]] forman el tribunal de la selección.
`,"Player/lore_publico/Personajes/Arthur.md":`---
titulo: Arthur
tipo: personaje
aliases:
  - Arturo
  - el dios
claves:
  - me gusta
  - comentario
resumen: El que le dio «me gusta» a tu comentario y te metió aquí. Dice que es un dios. Se aburre.
apariencia: Hombre rubio y muy pálido, sonrisa enorme, un rectángulo negro que siempre le tapa los ojos y camiseta blanca con las palabras «Praise GOD»
---

# Arthur

Leyó la bravuconada de [[Heo Seol-jin]], le hizo gracia y lo metió en la Torre a que la cumpliera. Cuando Seol-jin protestó, con toda la razón, por haber muerto en un segundo, le dio a [[Libur]] y lo mandó de vuelta.

Arrogante, encantado de conocerse y muy divertido mientras el chiste no seas tú. Aparece cuando quiere y contesta a lo que le apetece.
`,"Player/lore_publico/Personajes/Baek Do-yun.md":`---
titulo: Baek Do-yun
tipo: personaje
aliases:
  - Do-yun
  - Doyun
  - placa 313
claves:
  - "313"
resumen: El aspirante de al lado, placa 313. Simpático, atento y muy preguntón.
apariencia: Joven de sonrisa fácil, pelo castaño hasta la nuca, gafas de cristales tintados, guantes de cuero y mochila bien ordenada
---

# Baek Do-yun

### En esta campaña

Personaje original. Le tocó la placa siguiente a la de Seol-jin y desde entonces no se separa. Comparte el agua, explica cómo funciona todo y se ríe de los chistes malos.

Es su tercer examen. Pregunta a todo el mundo qué se siente al morir y volver, y apunta las respuestas.
`,"Player/lore_publico/Personajes/Dean.md":`---
titulo: Dean
tipo: personaje
aliases:
  - Rey del Pueblo de la Entrada
resumen: Número dos de la Torre y maestro de Alas Rojas. Un brazo mecánico y ninguna pose.
apariencia: Hombre rubio de ojos negros y piel algo morena, camiseta negra ajustada de manga larga, bufanda vieja marrón oscuro hecha jirones, cinturón rojo, pantalón negro ancho y brazo izquierdo mecánico con la mano roja
---

# Dean

Tiene pinta de maleante y es de lo más amable que hay en la Torre: alegre, cercano y serio justo cuando hace falta. Dirige [[Alas Rojas]] y supervisa el final del [[Examen de Jugador]].

Es espadachín móvil. Su **brazo izquierdo es una prótesis** de Mary Gennos que se convierte en espada. El de carne lo perdió contra [[Nagi]], y quien haya leído el primer capítulo de «Player» lo ha visto.
`,"Player/lore_publico/Personajes/Heo Seol-jin.md":`---
titulo: Heo Seol-jin
tipo: personaje
aliases:
  - Seol-jin
  - Seoljin
  - Heo Seoljin
  - Seol Jin
  - Heo Seol-Jin
resumen: Lector de «Player», bocazas en los comentarios y acomplejado en persona. Portador de Excalibur.
apariencia: Chico coreano de estatura media, pelo negro corto y revuelto, ojos negros, chaleco de punto beis sin mangas sobre camisa blanca, corbata roja, pantalón negro, calcetines blancos y chanclas negras
---

# Heo Seol-jin

En su instituto no le hablaba nadie, salvo para reírse. En los comentarios de «Player», en cambio, era un gigante: escribió que él le ganaría a [[Nagi]]. Le concedieron el combate. Duró un golpe.

Se cree muy poca cosa y se pone nervioso enseguida. También observa como nadie: **copia movimientos de espada solo con verlos**. Empieza sin saber hacer nada y con el arma más importante de la Torre, [[Libur]].
`,"Player/lore_publico/Personajes/Kim Tae-won.md":`---
titulo: Kim Tae-won
tipo: personaje
aliases:
  - Kim Taewon
  - Tae-won
  - Taewon
resumen: Aspirante callado que lo planea todo tres pasos antes. Su cara te suena.
apariencia: Chico delgado de estatura media, pelo rubio corto y ojos grises, expresión serena
---

# Kim Tae-won

Aspirante de la 97.ª promoción. Tranquilo, estratega y competitivo sin hacer ruido. Mira a [[Nagi]] con una admiración que intenta disimular, y mal.

### En esta campaña

Cuando se cruza con Seol-jin, tarda un segundo de más en apartar la vista.
`,"Player/lore_publico/Personajes/Kina Lillet.md":`---
titulo: Kina Lillet
tipo: personaje
aliases:
  - Lillet
  - Lilet
  - Kina
resumen: Elfa, maga de espíritus de fuego y aspirante de la 97.ª. No contesta a desconocidos.
apariencia: Elfa alta y delgada de orejas largas y puntiagudas, pelo rosa muy largo, ojos rojos, pendientes dorados largos con gemas negras y jersey negro de cuello alto con un rombo abierto y una línea dorada
---

# Kina Lillet

Aspirante de la misma promoción que Seol-jin. Conjura **espíritus de fuego**, y cuando lo hace conviene estar en otro sitio.

Parece de hielo: mira, decide que no le interesas y sigue andando. Quien consigue hablarle dos veces descubre que se aturulla con facilidad y que lo de ignorar a la gente es, en buena parte, no saber qué decir.
`,"Player/lore_publico/Personajes/Libur.md":`---
titulo: Libur
tipo: personaje
aliases:
  - Excalibur
  - Libra
  - Ribur
claves:
  - espada divina
resumen: Excalibur, el arma ego de un dios. Con un portador tan flojo tiene cuerpo de niña y paciencia de nadie.
apariencia: En forma humana, niña rubia y menuda de piel clara, vestido negro con un círculo blanco de borde dorado en el pecho, pulseras amarillas y vendas grises en las piernas. En forma de arma, una espada blanca y dorada
---

# Libur

Es **Excalibur**, y no hay arma ego por encima de ella. Su aspecto depende de quien la lleva: como Seol-jin apenas tiene fuerza, ella parece una cría. Si él crece, ella también.

Fría y cortante al principio, impulsiva después, celosa siempre. No soporta que la llamen «cosa» ni que su portador mire otras espadas. Cuando se preocupa, insulta más bajo.

### En esta campaña

Le gusta lo dulce y lo niega. Duerme como un tronco y ocupa toda la cama.
`,"Player/lore_publico/Personajes/Momo.md":`---
titulo: Momo
tipo: personaje
aliases:
  - la examinadora del grupo C
resumen: Examinadora del grupo C y manipuladora de gólems. Es la que más gente suspende.
apariencia: Mujer de pelo hasta la cintura y flequillo largo, vestido rojo de punto y cuello alto con adornos de hojas y pulseras gruesas
---

# Momo

Lleva el grupo C del [[Examen de Jugador]] y maneja **gólems**. Suspende a más aspirantes que sus dos compañeras.

### En esta campaña

Explica las normas una vez, en voz normal, mientras hace otra cosa. No es maldad: quiere saber quién escucha. Se fija más en cómo se trata a los demás que en quién llega primero, y eso no lo dice.
`,"Player/lore_publico/Personajes/Nagi.md":`---
titulo: Nagi
tipo: personaje
resumen: La número uno. Mató a Seol-jin de un golpe y seguramente no se acuerda.
apariencia: Mujer de pelo blanco y ojos rojos, sin expresión, jersey negro de cuello alto, abrigo blanco corto con detalles celestes y dorados, capa pequeña sobre una hombrera dorada, pantalón y botas negros
---

# Nagi

Capitana de [[Avalon]] y primera del [[Rango Top]]. Espadachina. Su técnica se llama **Dominio Absoluto**: lo que entra en su alcance deja de decidir.

No es cruel. Es que no ve motivo para alargar nada. Habla poco y nunca levanta la voz.
`,"Player/lore_publico/Personajes/Pastis.md":`---
titulo: Pastis
tipo: personaje
resumen: Aspirante de la 97.ª, escandaloso y terco. Copia habilidades ajenas si se cumplen sus condiciones.
apariencia: Joven delgado y fibroso de ojos grises, abrigo verde corto con capucha de pelo beis casi siempre puesta, botones dorados y jersey gris oscuro de cuello alto y manga corta
---

# Pastis

Entra en los sitios hablando. Presume, discute y no da su brazo a torcer, y debajo de todo ese ruido hay alguien que analiza cada gesto del rival. Leal hasta la tozudez.

Su habilidad, **Juez Inmediato**, le deja copiar lo que hacen otros cuando se cumplen unas condiciones. Tiene trato con [[Northwalk]].

### En esta campaña

Cuáles son esas condiciones no se lo dice a nadie, y se le escapa la mitad cada vez que presume.
`,"Player/lore_publico/Personajes/Ran.md":`---
titulo: Ran
tipo: personaje
aliases:
  - el guardián
  - guardián de la Entrada
resumen: Guardián del Pueblo de la Entrada. Lo ha visto todo y casi nada le sorprende.
apariencia: Hombre alto de ojos amarillos, coleta larga rubio ceniza, jersey negro de cuello alto y gabardina azul oscuro con detalles amarillos
---

# Ran

Guarda el [[Pueblo de la Entrada]]. Si hay una pelea en la plaza, termina cuando llega él.

### En esta campaña

Fue quien encontró a Seol-jin en la escalera del templo, en chanclas, y le indicó dónde era el examen. No le preguntó por la niña rubia. Sí le miró las manos.
`,"Player/lore_publico/Personajes/Sumama.md":`---
titulo: Sumama
tipo: personaje
resumen: Oni de piel roja con un bate enorme. Tranquila, protectora y mejor compañía de lo que parece.
apariencia: Oni de piel roja con dos cuernos, orejas puntiagudas, pelo blanco largo, ojos amarillos sobre fondo negro, gorra negra, sudadera roja, pantalón corto negro, pañuelo donde pone «Baseball» y un bate gigante al hombro
---

# Sumama

Se toma la vida con calma hasta que alguien se mete con uno de los suyos. Entonces batea.

Sube la Torre para **encontrar a su madre**, que desapareció. Lo cuenta sin dramatismo, como quien explica adónde va el tren.
`,"Player/lore_publico/Personajes/Van Sigmund.md":`---
titulo: Van Sigmund
tipo: personaje
aliases:
  - Sigmund
  - Ban Sigmund
  - Lucia
resumen: Vicecapitán de Avalon. Nadie conoce su cara, su edad ni su pasado.
apariencia: "Nadie sabe describir su rostro. Lo que se recuerda es a Lucia, su bastón ego: en forma humana, una mujer de pelo negro con los ojos vendados y un jersey gris de mangas atadas como una camisa de fuerza"
---

# Van Sigmund

Mueve los hilos de [[Avalon]] mientras [[Nagi]] pone la espada. De él no se sabe **la cara, la edad ni de dónde salió**, y no parece tener prisa por aclararlo.

Lleva a **Lucia**, un bastón ego (ver [[Armas Ego]]) que comparte con él lo que percibe. Ella disfruta demasiado de su trabajo.
`,"Player/lore_publico/Reglas/Armas Ego.md":`---
titulo: Armas Ego
tipo: regla
aliases:
  - Arma Ego
  - Ego Weapon
  - arma con alma
  - Maestro de Armas Ego
  - armas ego
resumen: Armas con alma y forma humana que crecen con su dueño. A portador flojo, arma floja.
siempre: true
---

# Armas Ego

Un arma ego tiene alma, voz, carácter y **una forma humana**. Crece a la vez que su dueño: en manos de alguien débil es más débil, y hasta parece más pequeña. La clase de quien pelea con una es **Maestro de Armas Ego**, y hay muy pocos.

Las que se conocen: [[Libur]], que es Excalibur; Lucia, el bastón de [[Van Sigmund]]; y Hwaryeon, la katana de Asaryun, antigua número 8.

### En esta campaña

- **Sincronía**: cuánto se entienden portador y arma. Sube al pelear de acuerdo, al escucharla y al cuidarla. Baja si se la trata como una herramienta.
- **Sobrecarga** (barra de riesgo): sube al pedirle más de lo que el portador aguanta: 1 por un esfuerzo, 2 o 3 por una locura. A 8 el arma quema; llena, se apaga, vuelve a su forma humana y se queda dormida. Baja descansando los dos, 3 por noche.
`,"Player/lore_publico/Reglas/Jugadores.md":`---
titulo: Jugadores
tipo: regla
aliases:
  - Jugador
  - Jugadora
  - Player
  - clase
  - clases
resumen: "Quienes suben la Torre: aprueban un examen, tienen una clase y pagan sus habilidades con Karma."
siempre: true
---

# Jugadores

- Para serlo hay que aprobar el [[Examen de Jugador]]. También hay quien compra el título con dinero, y se nota.
- Cada uno tiene una **clase**: qué hace y cómo. Maga de espíritus, espadachín móvil, manipuladora de gólems, maestro de armas ego.
- A los fuertes se les exige **declarar su clase en público**. Desde ese momento figuran en el [[Rango Top]], y todo el mundo sabe cómo pelean.
- Quien se niega a declararla pasa al otro lado de la ley: ver [[Unrankers]].
- Sus habilidades gastan [[Karma]].
`,"Player/lore_publico/Reglas/Karma.md":`---
titulo: Karma
tipo: regla
resumen: La energía de todas las habilidades. Se gasta al usarlas y solo vuelve durmiendo.
siempre: true
---

# Karma

Es lo que mueve cualquier habilidad. Cuando se agota, al Jugador le queda poco más que su propio cuerpo hasta que duerme lo suficiente. Por eso los veteranos no se lucen al principio de una pelea.

### En esta campaña

- Una técnica normal gasta 1 de Karma; una grande, 2 o 3.
- Dormir una noche entera lo llena. Una cabezada devuelve 2.
- A 1 o menos no hay técnicas: toca pensar, correr o convencer a alguien.
`,"Player/lore_publico/Reglas/La Torre.md":`---
titulo: La Torre
tipo: regla
aliases:
  - Torre Celeste
  - Terrarium
  - Terrario
  - Terrario del Castillo Celeste
  - Sky Tower Terrarium
resumen: Un castillo en el cielo que se sube planta a planta. En la cima se concede cualquier cosa.
siempre: true
---

# La Torre

Su nombre entero es **Terrario del Castillo Celeste**. Parece sacada de un sueño y se sube planta a planta. A quien llegue a la cima se le concede cualquier deseo, y con eso basta para que nadie pregunte quién la puso ahí.

- Quienes la suben son los [[Jugadores]].
- Dentro no se muere para siempre: ver [[Muerte y regreso]].
- De una planta a otra se pasa por las [[Puertas]].
- Abajo, alrededor de la entrada, está el [[Pueblo de la Entrada]].

### En esta campaña

Cada planta es un mundo pequeño con su cielo y una regla propia. Lo primero al llegar es averiguar cuál. Suele descubrirla el que la incumple.
`,"Player/lore_publico/Reglas/Límites de la mesa.md":`---
titulo: Límites de la mesa
tipo: regla
resumen: Qué se cuenta y qué no en esta historia.
siempre: true
---

# Límites de la mesa

- Libur, las demás armas con aspecto infantil y cualquier estudiante quedan fuera de toda trama romántica o sexual. Son compañeras, familia o rivales.
- No hay escenas sexuales con nadie. El descaro de Lulu es teatro para poner nervioso y no pasa de ahí.
- La violencia es de manhwa de acción: duele y tiene consecuencias, sin recrearse.
- El acoso que Seol-jin sufrió en el instituto se nombra cuando importa. No se revive como espectáculo.
`,"Player/lore_publico/Reglas/Muerte y regreso.md":`---
titulo: Muerte y regreso
tipo: regla
aliases:
  - templo
  - templos
  - revivir
  - resucitar
resumen: "En la Torre nadie muere del todo: despiertas en el templo de esa planta y pagas un precio."
---

# Muerte y regreso

Quien cae en la Torre **revive en el templo de esa planta**, y regresar tiene un precio. Los [[Unrankers]] son la excepción: ellos no vuelven.

Que no sea definitivo no lo hace amable. Duele igual, se recuerda entero y hay gente que se aprovecha de ello.

### En esta campaña

El precio lo decide el templo y nunca es dinero: un objeto querido, un día entero de sueño, un recuerdo bueno, una promesa. Cuantas más veces se vuelve, más cerca apunta.
`,"Player/lore_publico/Reglas/Puertas.md":`---
titulo: Puertas
tipo: regla
aliases:
  - puerta roja
  - puerta azul
  - puerta naranja
resumen: Unen las plantas. Las hay azules, naranjas y rojas, y no hay muchas en cada una.
---

# Puertas

Sirven para subir o bajar de planta y hay un número limitado en cada una. Se distinguen por el color: azul, naranja o rojo.

Las **rojas** no se cruzan como las demás. Cuesta mucho encontrarlas y hace falta que en el grupo vaya un High Ranker (ver [[Rango Top]]). A los novatos se les enseña una sola cosa sobre ellas: si ves una, avisa a tu gremio y vete.

### En esta campaña

Las azules son de paso. Las naranjas piden algo a cambio: una prueba, un peaje, una pelea corta.
`,"Player/lore_publico/Reglas/Rango Top.md":`---
titulo: Rango Top
tipo: regla
aliases:
  - ranking
  - Ranker
  - Rankers
  - High Ranker
  - High Rankers
  - número uno
claves:
  - puesto
  - lista
resumen: La lista de los Jugadores que han declarado su clase. Los 300 primeros son High Rankers.
---

# Rango Top

La clasificación oficial de la Torre. Los **300 primeros** son los High Rankers, y hay cosas que solo se pueden hacer con uno al lado, como cruzar una puerta roja (ver [[Puertas]]).

1. [[Nagi]], capitana de [[Avalon]].
2. [[Dean]], maestro de [[Alas Rojas]].
3. Kalzan.

Asaryun, que fue la número 8, ya no aparece en la lista.
`,"Player/sesiones/La-promoción-97/Campaña.md":`---
tipo: campaña
titulo: La promoción 97
rol: jugador
mecanicas:
  voces: true
  relojes: true
  atmosfera: true
  dado: true
  sugerencias: true
  mapa: true
  combate: true
reglas:
  - nombre: Arma al rojo
    si:
      - Sobrecarga >= 8
    entonces:
      - estado: Arma al rojo
        efecto: La empuñadura quema y cada tajo se desvía
        mod: -2
      - aviso: Libur vibra tanto que te duelen los dientes. Un esfuerzo más y se apaga.
  - nombre: Libur se apaga
    si:
      - Sobrecarga >= 10
    entonces:
      - modo: Libur dormida
        texto: Libur ha vuelto a su forma humana y duerme. No hay espada ni técnicas suyas hasta que descanse y la Sobrecarga baje. Seol-jin tiene que protegerla y arreglárselas solo.
      - aviso: La espada se deshace en luz. Tienes en brazos a una niña dormida y las manos vacías.
  - nombre: Sin Karma
    si:
      - Karma <= 1
    entonces:
      - estado: Sin Karma
        efecto: No puede usar técnicas hasta dormir
        mod: -1
      - aviso: "Se te acaba el Karma: a partir de aquí, solo tú."
  - nombre: Dos a la vez
    si:
      - Sincronía >= 6
    entonces:
      - modo: Dos a la vez
        texto: Seol-jin y Libur se mueven sin hablarse. Mientras dure, lo que intenten juntos les sale mejor y ella propone jugadas.
      - aviso: Por primera vez, la espada tira hacia donde ibas a ir tú.
  - nombre: Camino del templo
    si:
      - Vida <= 0
    entonces:
      - modo: Camino del templo
        texto: "Seol-jin ha caído. No muere para siempre: despierta en el templo de esta planta y el templo le pide un precio. Cuéntalo y ajusta la Vida cuando lo pague."
      - aviso: Todo se queda en blanco. Ya conoces este sitio.
personajes:
  - nombre: Heo Seol-jin
    concepto: Paria de su instituto y gigante de los comentarios, metido en su webtoon favorito con la mejor espada y las peores chanclas
    rasgos: Copia un movimiento de espada con verlo una vez. Se sabe de memoria los primeros capítulos de este mundo
    apariencia: Chico coreano de estatura media, pelo negro corto y revuelto, ojos negros, chaleco de punto beis sobre camisa blanca, corbata roja, pantalón negro, calcetines blancos y chanclas negras
    personalidad: Se cree poca cosa y se le escapa la lengua justo cuando debería callarse. Nervioso, observador y más cabezota de lo que él sabe. Se pone colorado con un cumplido y muy serio cuando humillan a otro.
    trasfondo: En clase comía solo. En el móvil discutía de tácticas con desconocidos y ganaba. Escribió que le ganaría a Nagi; un tal Arthur le dio a «me gusta» y el suelo desapareció. Nagi lo partió antes de que terminara la frase. Protestó tanto que Arthur, muerto de risa, le dio a Excalibur.
    voces:
      - nombre: Comentarista
        caracter: El de internet. Chulo, rápido, con análisis táctico y emoticonos.
      - nombre: Última fila
        caracter: El del instituto. Pide perdón por estar y sabe dónde está la salida.
      - nombre: Lector
        caracter: Recuerda viñetas. «Esto sale en el capítulo tres», y a veces ya no es verdad.
      - nombre: Libur
        caracter: Vibra en la empuñadura. Manda, se queja y casi siempre lleva razón.
---

# La promoción 97

Heo Seol-jin escribió en los comentarios de su webtoon favorito que él le ganaría a la número uno. Hace una hora lo comprobó y duró un golpe. Ha vuelto con Excalibur, que lo desprecia, y con una placa de aspirante al examen de Jugador en el grupo que más gente suspende. Tiene que aprobar sin nivel, sin clase y en chanclas, y averiguar si se puede ser alguien aquí sin haberlo sido allí. Tono: acción de torre que se gana pensando, humor de comentarios de internet y dos bocazas que aprenden a pelear juntos.
`,"Player/sesiones/La-promoción-97/Rama - Principal.md":`---
tipo: rama
id: rmy340vbs1qtr
nombre: Principal
creada: 2026-12-25T14:52:47.128Z
---

# La promoción 97

<!-- turno {"id":"tmy340vbrrnse","de":"ia","fecha":"2026-12-25T14:52:47.126Z","voz":"Narrador","punto":"Suena el reloj de arena"} -->
**▸ Narrador**

Hace una hora estabas muerto. Ahora estás en una cola.

—Endereza la espalda —dice tu espada—. Me das vergüenza.

La placa que te han colgado del cuello lleva el 312. Delante de ti hay un tipo con cuatro cuernos, una señora que afila dos hachas y un caballero de armadura completa que lleva un rato mirándote las chanclas. Cincuenta aspirantes, grupo C. En los comentarios lo llamaban «la trituradora». Tú también lo llamabas así, desde la cama, con un bollo en la mano.

El patio es una caja de piedra hundida entre gradas. Columnas partidas, una zanja, cuatro estatuas enormes con hojas grabadas en la nuca. Al fondo, a unos ochenta metros, una puerta abierta. En un palco, una mujer vestida de rojo le da la vuelta a un reloj de arena sin dejar de pelar una mandarina.

—Cruzad con la placa entera antes de que caiga la arena —dice Momo, sin levantar la voz—. No hace falta que los rompáis.

Lo ha dicho una sola vez. La señora de las hachas está hablando. El caballero sigue con tus chanclas. Juraría uno que solo lo habéis oído tres personas: la elfa de pelo rosa que espera apartada, tú, y el chico de la placa 313, que te sonríe detrás de unas gafas oscuras.

—¿Tu primera vez? —te susurra—. Tranquilo. Oye, tienes cara de haber revivido hace poco. ¿Qué se siente?

Una de las estatuas gira la cabeza. Suena como una lápida al arrastrarse.

El hombre de los cuatro cuernos grita y echa a correr, y media cola echa a correr detrás de él.

—Bueno, bocazas —vibra Libur en tu mano—. ¿Cuál es el plan?

<!-- hud {"estado":{"personajes":[{"nombre":"Heo Seol-jin","stats":[{"nombre":"Vida","valor":9,"max":10},{"nombre":"Karma","valor":6,"max":6},{"nombre":"Sincronía","valor":2,"max":10},{"nombre":"Sobrecarga","valor":2,"max":10,"inversa":true}],"habilidades":[{"nombre":"Copiar el tajo","texto":"Repite un movimiento de espada que haya visto entero. Sale tosco: a la primera pierde fuerza, a la tercera ya es suyo. 1 de Karma."},{"nombre":"Tajo de Excalibur","texto":"Libur suelta una parte de lo que es. Corta piedra. 2 de Karma y sube 2 la Sobrecarga. En combate tarda 3 rondas en volver."},{"nombre":"Llamar a Libur","texto":"La pasa de espada a niña, o al revés, a dos pasos de distancia. Sirve para pillar por sorpresa. Ella puede negarse."},{"nombre":"Lector de «Player»","texto":"Recuerda un dato de los primeros capítulos sobre alguien famoso o un sitio. Una vez por escena, y puede haber cambiado."}],"inventario":["Libur, en forma de espada","Placa de madera n.º 312","Móvil al 14 %, sin cobertura","Corbata roja del uniforme","Medio bollo de judía roja envuelto en papel"],"estados":[{"nombre":"Muerto hace una hora","tipo":"mental","efecto":"El cuerpo recuerda el corte de Nagi: le tiemblan las manos si alguien desenvaina deprisa","mod":-1}]}],"relojes":[{"nombre":"Reloj de arena","segmentos":6,"lleno":1,"descripcion":"Si se llena, se cierra la puerta norte y suspende quien siga en el patio","oculto":false},{"nombre":"La placa 313","segmentos":6,"lleno":1,"descripcion":"Avanza cuando Do-yun se acerca al gólem del centro o Seol-jin contesta a sus preguntas. Si se llena, el gólem deja de obedecer a Momo","oculto":true}],"escena":{"lugar":"Patio de los Gólems, puerta sur","momento":"Mediodía, día del examen"},"tono":"tension","codex":[],"revelados":[],"notas":[],"mapa":{"escala":90,"manual":false,"nota":"Hay que cruzar de sur a norte. Las columnas tapan la vista, pero los gólems se guían por el oído. La zanja obliga a dar un rodeo o a saltar.","zonas":[{"nombre":"Puerta sur","x":38,"y":51,"ancho":24,"alto":8,"tipo":"normal"},{"nombre":"Columnas rotas","x":4,"y":24,"ancho":28,"alto":24,"tipo":"cobertura"},{"nombre":"Gólem del centro","x":40,"y":22,"ancho":20,"alto":16,"tipo":"peligro"},{"nombre":"Zanja","x":68,"y":26,"ancho":28,"alto":10,"tipo":"peligro"},{"nombre":"Palco de Momo","x":4,"y":2,"ancho":22,"alto":12,"tipo":"normal"},{"nombre":"Puerta norte","x":40,"y":2,"ancho":20,"alto":10,"tipo":"salida"}],"fichas":[{"nombre":"Heo Seol-jin","bando":"jugador","x":46,"y":54,"nota":"","oculta":false,"movida":false},{"nombre":"Baek Do-yun","bando":"neutral","x":56,"y":54,"nota":"a tu lado, ajustándose las gafas","oculta":false,"movida":false},{"nombre":"Kina Lillet","bando":"neutral","x":34,"y":49,"nota":"apartada, sin mirar a nadie","oculta":false,"movida":false},{"nombre":"Momo","bando":"neutral","x":15,"y":8,"nota":"sentada en la barandilla, pelando una mandarina","oculta":false,"movida":false}]},"combate":null}} -->
`};async function eh(e){if(!e.rutas().some(e=>e.startsWith(`Player/`)))for(let[t,n]of Object.entries(dm))await e.modificar(t,e=>e===void 0?n:void 0,{motivo:`ejemplo`})}var th={"Chainsaw-Man":{"Chainsaw-Man/Mundo.md":`---
tipo: mundo
titulo: Chainsaw Man
descripcion: Japón, 1997. Los demonios nacen de lo que la gente teme, y hay funcionarios con traje, corbata y machete que cobran por matarlos.
tono: Acción brutal, humor negro y ternura donde menos toca
inspiracion: Chainsaw Man, de Tatsuki Fujimoto. Personaje, misión y secretos originales.
---

# Chainsaw Man

Todo lo que da miedo tiene un demonio con su nombre. Cuanta más gente lo teme, más fuerte es. El Demonio del Tomate se mata con una pala; el de la Oscuridad, mejor no nombrarlo.

La gente convive con ello como con los terremotos: hay seguros, carteles en el metro y un número al que llamar. Al otro lado contestan cazadores mal pagados que han vendido un ojo, un dedo o diez años de vida a un demonio para poder matar a otro.

Esta campaña empieza en el turno de noche, con los casos que nadie quiere firmar.
`,"Chainsaw-Man/gm_secretos/Giros/Lo que Jin pagó.md":`---
titulo: Lo que Jin pagó
tipo: giro
resumen: La señora Fumi es la madre de Jin. Él no la reconoce porque ese recuerdo ya lo gastó.
afecta:
  - Señora Fumi
  - El Cerrojo
  - Créditos Kamome
condicion: Si Jin pierde cinco recuerdos más, si abre la puerta de El Cerrojo, o si pregunta a Fumi por su dedo.
---

# Lo que Jin pagó

Hace dos años el puesto de fideos iba a cerrar. Jin firmó como avalista en Créditos Kamome y se puso a cobrar deudas ajenas para tapar la suya. La primera vez que usó su contrato, [[El Cerrojo]] se llevó **la cara de su madre**.

- La [[Señora Fumi]] lo sabe. Se lo contó Makima, junto con una recomendación: no decirle nada, por su bien.
- El meñique que le falta fue un pago. Lo hizo para que Kamome dejara en paz a Jin.
- El cuaderno de Jin tiene una página arrancada. La arrancó él, el día que leyó en ella un nombre que no le decía nada.

Pistas: ella sabe cómo le gustan los fideos, le llama «hijo» y se corrige, nunca le cobra.
`,"Chainsaw-Man/gm_secretos/Planes/El hombre del mostrador.md":`---
titulo: El hombre del mostrador
tipo: plan
aliases:
  - Demonio de la Deuda
  - el Prestamista
resumen: Créditos Kamome es un demonio nacido de la crisis, y está comprando la galería entera cuerpo a cuerpo.
afecta:
  - Créditos Kamome
  - Galería Asahi
condicion: Si Jin firma algo, si sigue a un cliente hasta el fondo del local, o cuando el reloj «Vence el plazo» se llene.
---

# El hombre del mostrador

Es el **Demonio de la Deuda**, y en el Japón de después de la burbuja nunca había comido tan bien. Se tragó un [[Trozo del Demonio de las Armas]] y desde entonces hace cuentas a lo grande.

- Presta dinero de verdad. Cobra el interés en carne, y quien paga olvida el cobro pero no la culpa.
- No puede tocar a quien no le debe nada. Por eso ofrece: un té, un paraguas, un favor pequeño.
- Cuando todos los vecinos de la galería sean deudores, podrá cobrarlos de golpe y dejar de ser un demonio de barrio.
- **Punto débil**: está obligado a dar recibo. Si alguien le demuestra una cuenta mal hecha, pierde lo cobrado de más, y ha hecho trampa muchas veces. Los recibos están en la trastienda.

Trata a todo el mundo de usted. Nunca miente: omite.
`,"Chainsaw-Man/gm_secretos/Secretos/La orden de Kasa.md":`---
titulo: La orden de Kasa
tipo: secreto
resumen: Kasa tiene orden de matar a Jin el día que olvide para quién trabaja.
afecta:
  - Kasa
  - Makima
condicion: Cuando el reloj oculto «Kasa decide» se llene, si Jin encuentra el sobre en su chubasquero, o si le salva la vida pagando un precio alto.
---

# La orden de Kasa

Un cazador que va perdiendo la memoria es un riesgo. [[Makima]] le dio a [[Kasa]] un sobre sellado: si Jin deja de recordar que es de Seguridad Pública, lo mata ella.

Sus tres compañeros anteriores acabaron así. Los tres le caían bien. Lleva una libreta con lo que Jin olvida, y miente en los informes: ha escrito «sin novedad» cuatro veces.

Si le toca elegir, dudará. Lo que Jin haya hecho por ella pesa más que cualquier discurso.
`,"Chainsaw-Man/gm_secretos/Secretos/Los ojos de Makima.md":`---
titulo: Los ojos de Makima
tipo: secreto
resumen: Makima no es humana, y a Jin no lo sacó del calabozo por lástima.
afecta:
  - Makima
  - Cuarta División Especial
condicion: Solo al final de un arco largo, o si Jin intenta cerrarle una puerta a Makima y la puerta no obedece.
---

# Los ojos de Makima

[[Makima]] es el **Demonio del Control**. Domina a quien considera inferior a ella, y son casi todos. Oye por los oídos de ratas y pájaros: en la galería siempre hay una paloma de más.

Quiere el trozo que se tragó el prestamista. También quiere saber si el contrato de Jin puede cerrar algo muy grande durante unos segundos. Él es un ensayo.

No amenaza ni explica. Si Jin sospecha, ella se entera, y es todavía más amable.
`,"Chainsaw-Man/lore_publico/Eventos/El ataque del Demonio de las Armas.md":`---
titulo: El ataque del Demonio de las Armas
tipo: evento
aliases:
  - Demonio de las Armas
  - Demonio Pistola
resumen: En 1984 cruzó el mundo en unos minutos y mató a más de un millón de personas.
---

# El ataque del Demonio de las Armas

18 de noviembre de 1984. Apareció, dio la vuelta al mundo en menos de cinco minutos y desapareció. Más de un millón de muertos. En Japón estuvo veintiséis segundos.

Desde entonces las armas de fuego están prohibidas o escondidas, las noticias hablan de él en voz baja y media Seguridad Pública ficha con la esperanza de matarlo.

Por el camino fue soltando trozos de sí mismo: ver [[Trozo del Demonio de las Armas]].
`,"Chainsaw-Man/lore_publico/Facciones/Créditos Kamome.md":`---
titulo: Créditos Kamome
tipo: faccion
aliases:
  - Kamome
  - la oficina de préstamos
claves:
  - préstamo
  - préstamos
  - deuda
resumen: Oficina de préstamos de la Galería Asahi. Sin aval, sin preguntas, abierta toda la noche.
---

# Créditos Kamome

Un local estrecho con una gaviota de neón, un mostrador y una silla. Presta a quien los bancos echaron. No amenaza, no llama a casa, no manda a nadie a la puerta: los clientes vuelven solos.

Sus papeles están en regla y los inspectores salen de allí con cara de haber descansado. Nadie sabe describir al hombre del mostrador más allá de «muy amable».
`,"Chainsaw-Man/lore_publico/Facciones/Cuarta División Especial.md":`---
titulo: Cuarta División Especial
tipo: faccion
aliases:
  - la Cuarta
  - Cuarta División
resumen: "El experimento de Makima: humanos, posesos y cosas peores en el mismo equipo."
---

# Cuarta División Especial

La sección de Seguridad Pública que responde ante [[Makima]]. Mezcla cazadores normales con posesos y con gente que no saldría bien en una foto de carné.

Los demás la llaman el circo. También le mandan los casos que ellos no quieren. [[Aki Hayakawa]] pone el orden, [[Power]] lo quita y [[Denji]] pregunta a qué hora se come.
`,"Chainsaw-Man/lore_publico/Lugares/Galería Asahi.md":`---
titulo: Galería Asahi
tipo: lugar
aliases:
  - la galería
  - galería comercial Asahi
claves:
  - persiana
  - persianas
  - soportales
resumen: Calle comercial cubierta, medio arruinada. De noche solo abren un puesto de fideos y una oficina de préstamos.
---

# Galería Asahi

Doscientos metros de tiendas bajo un techo de plástico amarillento. Antes de la crisis había cola los domingos. Ahora tres de cada cuatro persianas llevan bajadas desde el 92.

Nadie se marcha del todo: los tenderos siguen viviendo encima de sus locales. En los dos últimos meses once vecinos han ido al hospital con partes del cuerpo que ya no están. Sin sangre, sin dolor y sin acordarse. Todos contestan lo mismo: «Se lo debía a alguien».
`,"Chainsaw-Man/lore_publico/Lugares/Sede de Seguridad Pública.md":`---
titulo: Sede de Seguridad Pública
tipo: lugar
aliases:
  - la sede
  - Seguridad Pública
resumen: Oficinas, máquinas de café malo y un sótano por el que no se pregunta.
---

# Sede de Seguridad Pública

Un edificio gris de Tokio con moqueta, fluorescentes y formularios para todo, incluido el de «pérdida de extremidad en acto de servicio».

En las plantas de arriba se reparten los casos. En el sótano hay demonios encadenados con los que se firman contratos, uno por celda. El turno de noche tiene un despacho sin ventana, dos mesas y un sofá en el que ha muerto alguien, aunque cada cual cuenta que fue otro.
`,"Chainsaw-Man/lore_publico/Objetos/Trozo del Demonio de las Armas.md":`---
titulo: Trozo del Demonio de las Armas
tipo: objeto
aliases:
  - trozo de bala
  - trozos del Demonio de las Armas
  - el trozo
resumen: Carne con forma de bala. El demonio que se la come se vuelve mucho más fuerte.
---

# Trozo del Demonio de las Armas

Un pedazo de carne prensada, frío, del tamaño de una bala. Cualquier demonio que lo trague gana una fuerza que no le corresponde.

Los trozos se atraen: varios juntos tiran hacia donde está el resto. Por eso Seguridad Pública los guarda, los pesa y paga primas por ellos. Encontrar uno en un caso menor significa que el caso ha dejado de ser menor.
`,"Chainsaw-Man/lore_publico/Personajes/Aki Hayakawa.md":`---
titulo: Aki Hayakawa
tipo: personaje
aliases:
  - Aki
  - Hayakawa
resumen: Cazador serio de la Cuarta. Hace el trabajo de tres y cocina para los otros dos.
apariencia: Joven de pelo negro recogido en un moño alto, pendientes, traje negro impecable, katana a la espalda
---

# Aki Hayakawa

Perdió a su familia en [[El ataque del Demonio de las Armas]] y vive para devolver el golpe. Tiene un contrato con el Demonio Zorro: ofrece piel y una cabeza enorme muerde lo que él señala.

Parece antipático. Es de los pocos que va a los funerales. Avisa a los nuevos de que no duren por orgullo.
`,"Chainsaw-Man/lore_publico/Personajes/Denji.md":`---
titulo: Denji
tipo: personaje
resumen: Recluta reciente de la Cuarta. Nadie explica qué hace ahí; él tampoco.
apariencia: Chico rubio despeinado, dientes afilados, ojeras, traje sin planchar y un cordón que le asoma por el pecho
---

# Denji

Pasó hambre de verdad y se le nota: guarda la comida, duerme donde caiga y le parece un lujo la mermelada. Es bruto, sincero y más listo de lo que él mismo cree.

Por la sede corre el rumor de que a un recluta le salen motosierras. Cuando alguien lo pregunta en serio, le cambian de turno.
`,"Chainsaw-Man/lore_publico/Personajes/El Cerrojo.md":`---
titulo: El Cerrojo
tipo: personaje
aliases:
  - Demonio Cerrojo
  - Demonio del Cerrojo
resumen: El demonio con el que Jin tiene contrato. Educadísimo. Cobra en recuerdos.
apariencia: Una puerta de hierro sin pared, con una mirilla por la que alguien mira desde el otro lado
---

# El Cerrojo

Nace del miedo a quedarse encerrado, y del miedo a no poder cerrar. Vive en una celda del sótano de [[Sede de Seguridad Pública]] que nadie ha visto abierta.

**El contrato de Jin:** gira una llave que no existe y algo se cierra o se abre durante unos segundos. A cambio, un recuerdo suyo se queda al otro lado de la puerta, para siempre. El Cerrojo elige cuál. Siempre pide permiso y siempre da las gracias.
`,"Chainsaw-Man/lore_publico/Personajes/Kasa.md":`---
titulo: Kasa
tipo: personaje
aliases:
  - Posesa del Paraguas
resumen: Posesa del Paraguas y compañera de Jin en el turno de noche. Odia la lluvia.
apariencia: Mujer joven y muy delgada, pelo negro liso cortado recto, varillas metálicas que le asoman entre el pelo como una diadema rota, chubasquero amarillo sobre el traje
---

# Kasa

Casi nadie teme a los paraguas, así que Kasa es, según ella misma, «el demonio más ridículo de Japón». Abre un paraguas de tela negra desde el antebrazo. Para una bala. Para casi todo, una vez.

Se toma las normas muy en serio, lee los manuales en voz alta y se enfada si Jin no ficha a la hora. Lleva tres compañeros en un año y no habla de ellos.
`,"Chainsaw-Man/lore_publico/Personajes/Kishibe.md":`---
titulo: Kishibe
tipo: personaje
resumen: Veterano que entrena a los que cree que pueden durar. Bebe para no hacer cuentas.
apariencia: Hombre mayor de pelo claro, cicatriz cosida en la mejilla, varios pendientes, abrigo oscuro y petaca en la mano
---

# Kishibe

Lleva más años cazando que nadie en [[Sede de Seguridad Pública]], y ese dato asusta más que cualquier currículum. Dice que los que sobreviven son los que tienen algún tornillo suelto.

Entrena a golpes, enseña de verdad y no se encariña. Eso último es mentira.
`,"Chainsaw-Man/lore_publico/Personajes/Makima.md":`---
titulo: Makima
tipo: personaje
resumen: Dirige la Cuarta División. Nadie la ha visto perder los nervios.
apariencia: Mujer de pelo rojizo en trenza larga, ojos amarillos con anillos concéntricos, traje y corbata negros, sonrisa mínima
---

# Makima

Habla despacio, recuerda el nombre de todo el mundo y consigue que obedecer parezca idea tuya. Firma los casos de la [[Cuarta División Especial]] y decide qué poseso trabaja y cuál no.

Fue ella quien sacó a Jin Asakura del calabozo. Le dio a elegir con mucha educación.
`,"Chainsaw-Man/lore_publico/Personajes/Power.md":`---
titulo: Power
tipo: personaje
resumen: Posesa de la Sangre. Se atribuye todo lo que sale bien y culpa al gato de lo demás.
apariencia: Chica de pelo rubio muy largo, dos cuernos rojos, pupilas en forma de cruz, chaqueta puesta de cualquier manera
---

# Power

Fabrica armas con sangre y mentiras con cualquier cosa. Se presenta como la futura presidenta de Japón. No se ducha si puede evitarlo y no se separa de su gato, Nyako.

Cobarde ante lo que de verdad da miedo, y por eso mismo un buen aviso: si Power corre, corre.
`,"Chainsaw-Man/lore_publico/Personajes/Señora Fumi.md":`---
titulo: Señora Fumi
tipo: personaje
aliases:
  - Fumi
resumen: Lleva el último puesto de fideos de la Galería Asahi. Invita a quien trabaja de noche.
apariencia: Mujer de unos cincuenta años, pañuelo azul en la cabeza, delantal con quemaduras, le falta el dedo meñique de la mano izquierda
---

# Señora Fumi

Abre a las once de la noche y cierra cuando se va el último. Conoce cada persiana de la [[Galería Asahi]] y a quién perteneció.

Habla poco de sí misma. A Jin le puso un plato delante la primera vez que lo vio, sin preguntar qué quería, y acertó.
`,"Chainsaw-Man/lore_publico/Reglas/Cazadores de demonios.md":`---
titulo: Cazadores de demonios
tipo: regla
aliases:
  - cazador de demonios
  - cazadores privados
  - cazador privado
resumen: Públicos o privados. Los privados cobran más; los públicos se quedan con lo que nadie aguanta.
---

# Cazadores de demonios

**Privados.** Empresas con tarifa por pieza. Trabajo rápido, demonios manejables, buen sueldo.

**Públicos.** Los de Seguridad Pública. Vacaciones pagadas, seguro médico, residencia y la mortalidad más alta de Japón. Les llegan los casos que los privados rechazan. Muchos fichan por venganza; otros, porque alguien les dio a elegir entre eso y algo peor.

Meterse en el caso de otro cazador es delito y, sobre todo, mala educación.
`,"Chainsaw-Man/lore_publico/Reglas/Contratos.md":`---
titulo: Contratos
tipo: regla
aliases:
  - contrato con un demonio
  - pacto
claves:
  - contrato
resumen: Un demonio te presta su poder y tú pagas con algo tuyo. Incumplir se paga con la vida.
siempre: true
---

# Contratos

Así pelea casi todo el mundo: das algo y un demonio te deja usar un pedazo de su poder.

- El precio lo pone el demonio: piel, uñas, un ojo, el gusto, años de vida. Los caros funcionan mejor.
- Las condiciones se cumplen al pie de la letra. A los demonios les encanta la letra.
- **Quien rompe un contrato, muere.** Da igual cuál de los dos lo rompa.
- Se puede firmar con más de uno, mientras quede algo que pagar.
`,"Chainsaw-Man/lore_publico/Reglas/Demonios.md":`---
titulo: Demonios
tipo: regla
aliases:
  - demonio
  - diablo
resumen: "Nacen del miedo a algo y llevan su nombre: a más miedo, más fuerza."
siempre: true
---

# Demonios

Cada demonio encarna una cosa que la gente teme: los murciélagos, las curvas de la carretera, quedarse sin trabajo. Su fuerza no depende de su tamaño, sino de **cuánta gente le tiene miedo ahora mismo**.

- Se curan bebiendo sangre, propia o ajena. Quitarles la sangre es media pelea.
- Huelen el miedo y saben usarlo. Un cazador que no lo siente los desconcierta.
- Casi todos odian a los humanos. Algunos prefieren hacer negocios.
- Matar a uno no acaba con lo que lo hizo nacer: tarde o temprano vuelve otro con el mismo nombre.
`,"Chainsaw-Man/lore_publico/Reglas/Posesos.md":`---
titulo: Posesos
tipo: regla
aliases:
  - poseso
  - posesa
  - fiend
resumen: Demonios dentro de un cadáver humano. Más débiles, más raros y, a veces, compañeros de trabajo.
---

# Posesos

Un demonio herido puede meterse en un cadáver y quedarse con él. Pierde casi toda su fuerza y gana manos, hambre de comida normal y problemas de personalidad.

Se les reconoce por la cabeza, que nunca queda bien: cuernos, picos, cosas que asoman. La ley manda matarlos. Seguridad Pública hace excepciones con los que colaboran, y les recuerda a diario que son eso, excepciones.
`,"Chainsaw-Man/sesiones/Turno-de-noche/Campaña.md":`---
tipo: campaña
titulo: Turno de noche
rol: jugador
mecanicas:
  voces: true
  relojes: true
  atmosfera: true
  dado: true
  sugerencias: true
  mapa: true
  combate: true
personajes:
  - nombre: Jin Asakura
    concepto: Excobrador de deudas de 22 años, fichado a la fuerza por Seguridad Pública, con un contrato que le cobra en recuerdos
    apariencia: Joven alto y delgado, pelo castaño oscuro mal cortado, una ceja partida, ojeras, traje negro una talla grande y corbata floja
    personalidad: Pone precio a todo para no admitir que algo le importa. Educado cuando amenaza y torpe cuando da las gracias. Apunta en un cuaderno lo que no quiere perder.
    trasfondo: "Cobraba deudas para quien pagara. Una noche una puerta se cerró detrás de él y al otro lado había un demonio; salió con un contrato y sin saber qué día era. Makima lo sacó del calabozo: seis años de servicio o doce de cárcel. Eligió el que daba cena."
    voces:
      - nombre: Cobrador
        caracter: Calculadora con sarcasmo. A todo le ve el precio y a todos el punto flaco.
      - nombre: Miedo
        caracter: Habla bajito, con mucha vergüenza. Casi siempre tiene razón.
      - nombre: Cerrojo
        caracter: Educadísimo y metálico. Ofrece tratos como quien ofrece té.
      - nombre: Hueco
        caracter: Lo que falta. Frases a medias, olores, una cara sin rasgos.
---

# Turno de noche

Jin Asakura, antiguo cobrador de deudas, cumple condena cazando demonios en el turno de noche de Seguridad Pública. Su contrato le cuesta recuerdos. Un caso aburrido en una galería comercial, vecinos que pierden partes del cuerpo sin enterarse, le va a pedir cuentas de lo que ha olvidado. Tono: violencia rápida y con consecuencias, humor absurdo en mitad del horror, cariño dicho a medias.
`,"Chainsaw-Man/sesiones/Turno-de-noche/Rama - Principal.md":`---
tipo: rama
id: rmy297zwas3m7
nombre: Principal
creada: 2026-12-25T00:30:31.546Z
---

# Turno de noche

<!-- turno {"id":"tmy297zwa6qrf","de":"ia","fecha":"2026-12-25T00:30:31.545Z","voz":"Narrador","punto":"Al empezar el turno"} -->
**▸ Narrador**

El caldo está tan caliente que no sabe a nada, y aun así es lo mejor que te ha pasado esta semana. La señora Fumi te ha puesto doble de cebolleta. No se la has pedido.

—Artículo catorce —dice Kasa, de pie a tu lado, con el manual abierto y las gotas resbalándole por el chubasquero—. «El agente no aceptará comida de las partes implicadas.» —Mira tu cuenco. Mira el suyo, intacto—. ¿Los fideos cuentan como comida?

La galería Asahi está casi a oscuras. Doscientos metros de persianas bajadas, un techo de plástico que tamborilea con la lluvia y, al fondo, una gaviota de neón que zumba: Créditos Kamome. Abierto. Once vecinos en dos meses, dice el parte. Un dedo, una oreja, un riñón. Ninguno se acuerda de nada. Seguridad Pública lo ha clasificado como «probable accidente doméstico».

La puerta de la gaviota se abre. Sale un hombre con traje de oficina, silbando. Camina hacia vosotros con una sonrisa enorme, de las de haberse quitado un peso de encima. Al pasar bajo la única farola que funciona ves la manga izquierda: le cuelga vacía desde el codo, doblada con cuidado y sujeta con un clip.

—Buenas noches —os dice, encantado—. Qué bien se queda uno cuando paga, ¿verdad?

A la señora Fumi se le ha caído el cucharón.

<!-- hud {"estado":{"personajes":[{"nombre":"Jin Asakura","stats":[{"nombre":"Vida","valor":12,"max":12},{"nombre":"Memoria","valor":9,"max":10},{"nombre":"Temple","valor":7,"max":10}],"habilidades":[{"nombre":"Cerrar","texto":"Gira una llave que no existe y algo se queda cerrado unos segundos: una puerta, un puño, una mandíbula. Cuesta 1 de Memoria. En combate tarda 2 rondas en volver."},{"nombre":"Abrir","texto":"Abre lo que esté cerrado: un candado, una mano que agarra, una herida. Cuesta 1 de Memoria, 2 contra algo vivo. En combate tarda 3 rondas en volver."},{"nombre":"Oficio de cobrador","texto":"Huele las mentiras sobre dinero y sabe por dónde se escapa la gente."}],"inventario":["Machete reglamentario","Bolsa de sangre para emergencias","Cuaderno con lo que no debe olvidar","Linterna","Cajetilla casi vacía"],"estados":[{"nombre":"Huecos en la memoria","tipo":"mental","efecto":"Hay caras que deberían sonarle y no le suenan","mod":0}]}],"relojes":[{"nombre":"Vence el plazo","segmentos":6,"lleno":1,"descripcion":"Si se llena, la galería entera paga a la vez","oculto":false},{"nombre":"Kasa decide","segmentos":6,"lleno":1,"descripcion":"Avanza cuando Jin olvida algo importante. Si se llena, Kasa cumple la orden","oculto":true}],"escena":{"lugar":"Galería Asahi, puesto de fideos","momento":"01:10, llovizna"},"tono":"calma","codex":[],"revelados":[],"notas":[],"mapa":{"escala":45,"manual":false,"nota":"La galería es un pasillo largo con techo de plástico. Las persianas bajadas no dejan salir por los lados; solo se sale por la calle o por el callejón de la basura.","zonas":[{"nombre":"Galería","x":2,"y":20,"ancho":96,"alto":22,"tipo":"normal"},{"nombre":"Fideos","x":6,"y":4,"ancho":24,"alto":15,"tipo":"cobertura"},{"nombre":"Kamome","x":60,"y":3,"ancho":20,"alto":16,"tipo":"peligro"},{"nombre":"Persianas bajadas","x":28,"y":44,"ancho":44,"alto":13,"tipo":"normal"},{"nombre":"Calle","x":2,"y":44,"ancho":17,"alto":13,"tipo":"salida"}],"fichas":[{"nombre":"Jin Asakura","bando":"jugador","x":24,"y":21,"nota":"","oculta":false,"movida":false},{"nombre":"Kasa","bando":"aliado","x":38,"y":32,"nota":"de pie, no se sienta en acto de servicio","oculta":false,"movida":false},{"nombre":"Señora Fumi","bando":"neutral","x":10,"y":11,"nota":"detrás del mostrador","oculta":false,"movida":false},{"nombre":"Cliente sonriente","bando":"neutral","x":70,"y":29,"nota":"acaba de salir de Kamome","oculta":false,"movida":false}]},"combate":null}} -->
`},"Oshi-no-Ko":{"Oshi-no-Ko/Mundo.md":`---
tipo: mundo
titulo: Oshi no Ko
descripcion: El mundo del espectáculo japonés, visto desde detrás del escenario. Todo el mundo miente; la gracia está en averiguar quién miente por cariño.
tono: Drama e intriga entre bambalinas, humor de oficina y un reloj que no se para
inspiracion: Oshi no Ko, de Aka Akasaka y Mengo Yokoyari. Personaje, trama y secretos originales, en los días previos al concierto del Domo.
---

# Oshi no Ko

En este mundo la mentira es un arma, y también un regalo. Una idol sonríe y miles de personas creen que esa sonrisa es para ellas. Durante tres minutos lo es.

Detrás hay focos que queman, contratos, celos, ensayos con fiebre y gente que cobra por saber dónde vives. La fama no se gana una vez: se alquila por semanas.

La campaña empieza cuando B-Komachi está a punto de llenar el Domo de Tokio. Faltan siete días y todo el mundo tiene algo que perder.
`,"Oshi-no-Ko/gm_secretos/Giros/El ramo blanco.md":`---
titulo: El ramo blanco
tipo: giro
aliases:
  - Ryosuke
resumen: Un fan que se siente engañado irá a la puerta de Ai la mañana del Domo.
afecta:
  - Ai Hoshino
  - Domo de Tokio
condicion: "Cuando el reloj oculto «El ramo blanco» se llene. Se puede evitar: todo lo que Yuna averigüe a tiempo cambia ese día."
---

# El ramo blanco

**Ryosuke** tiene poco más de veinte años y gastó en B-Komachi todo lo que tenía. Alguien muy amable le ha contado que Ai tiene hijos, y dónde vive. Las rosas blancas son suyas.

- Prueba primero con flores, cada vez más cerca: la sala, la oficina, el portal.
- La mañana del concierto llamará al timbre con un ramo que esconde un cuchillo.
- No es un monstruo. Quiere que le digan que algo fue verdad. Ai recuerda su nombre y el regalo que le hizo, aunque ella diga que olvida los nombres.

**Este final no está escrito.** Cambiar la dirección, vigilar el portal, hablar con él, sacar a Senba de en medio o estar allí a esa hora: cualquier plan sensato debe tener una oportunidad real. Si falla, contarlo con contención y sin detalles.
`,"Oshi-no-Ko/gm_secretos/Planes/Quién sabe dónde vive Ai.md":`---
titulo: Quién sabe dónde vive Ai
tipo: plan
resumen: Senba vende los horarios de la gira. Cree que los compra una revista.
afecta:
  - Daigo Senba
  - Semanario Geki
  - Ai Hoshino
condicion: Si Yuna compara quién conocía cada dirección, si sigue a Senba un jueves, o si le pregunta por las deudas de su hermano.
---

# Quién sabe dónde vive Ai

[[Daigo Senba]] paga el tratamiento de su hermano vendiendo horarios y puertas de salida. Su comprador dice ser del [[Semanario Geki]]. Orie Kanda no lo conoce: esa pista desmonta la mentira.

El comprador es **Hikaru Kamiki**, un joven actor de sonrisa preciosa y modales perfectos, padre de los niños. No amenaza a nadie. Reúne información, encuentra a la persona más frágil de la sala y le cuenta exactamente lo que le hará daño.

- Hace nueve días, Senba dio por fin una dirección particular. Desde entonces no duerme.
- Si se le trata como a una persona y no como a un traidor, confiesa y ayuda.
- Kamiki no se deja ver. Como mucho, un chico amable que sujeta una puerta y pregunta si todo va bien.
`,"Oshi-no-Ko/gm_secretos/Secretos/La frase de la audición.md":`---
titulo: La frase de la audición
tipo: secreto
resumen: Ai pidió que contrataran a Yuna. Le debe la frase con la que aprendió a mentir.
afecta:
  - Ai Hoshino
  - Semanario Geki
condicion: Si Yuna le pregunta a Ai por qué la eligió, o si ve la entrevista antigua entera.
---

# La frase de la audición

Con diez años, Yuna le dijo a una entrevistadora: «Si finges algo con todas tus fuerzas, al final alguien lo recibe de verdad. Y entonces ya no es mentira». Una niña sin familia vio aquel programa en la sala común de un centro de acogida. Era [[Ai Hoshino]].

- Ai recuerda la frase palabra por palabra. Fue ella quien insistió en contratar a Yuna.
- El reportaje que hundió a Yuna lo vendió su propia madre. El [[Semanario Geki]] conserva el recibo; Orie Kanda se lo daría si se lo pide de frente.
- Ai quiere hacerle una sola pregunta y no encuentra el momento: si al final se hizo verdad.
`,"Oshi-no-Ko/gm_secretos/Secretos/Los niños de Miyako.md":`---
titulo: Los niños de Miyako
tipo: secreto
aliases:
  - Aqua
  - Ruby
  - Aquamarine
  - los mellizos de Ai
resumen: Los mellizos son hijos de Ai. Si se supiera, se acabaría todo.
afecta:
  - Miyako Saitou
  - Ai Hoshino
  - Ichigo Production
condicion: Si Yuna acompaña a Ai a su casa, si los niños se descuidan delante de ella, o si el Semanario Geki consigue una foto.
---

# Los niños de Miyako

Aqua y Ruby son hijos de [[Ai Hoshino]]. Lo saben cuatro personas: ella, los Saitou y el padre. [[Miyako Saitou]] los hace pasar por suyos.

- En casa, Ai es torpe, risueña y feliz. Todavía no se ha atrevido a decirles que los quiere, por miedo a que sea otra mentira.
- Los niños no son niños corrientes: cuando creen que nadie escucha hablan como adultos. Recuerdan otra vida. Si alguien los pilla, disimulan mal.
- Aqua observa a cualquiera que se acerque a su madre. Puede ser el mejor aliado de Yuna, o quien la eche.

Tratarlos siempre como lo que son para el mundo: dos críos a los que hay que mantener a salvo.
`,"Oshi-no-Ko/lore_publico/Facciones/B-Komachi.md":`---
titulo: B-Komachi
tipo: faccion
aliases:
  - BKomachi
  - el grupo
resumen: El grupo de idols del momento. Una centro que brilla y unas compañeras que lo saben.
---

# B-Komachi

Empezaron cantando para veinte personas en un sótano. Ahora llenan pabellones y el próximo paso es el [[Domo de Tokio]].

El grupo funciona porque [[Ai Hoshino]] está en el centro. Las demás trabajan igual de duro y salen en la mitad de los planos. Se quieren, se tienen envidia y casi nunca hablan de ninguna de las dos cosas.
`,"Oshi-no-Ko/lore_publico/Facciones/Ichigo Production.md":`---
titulo: Ichigo Production
tipo: faccion
aliases:
  - Strawberry Productions
  - la agencia
resumen: Agencia pequeña que se lo ha jugado todo a un solo grupo.
---

# Ichigo Production

Tres despachos, una sala de ensayo con humedad y una furgoneta que solo arranca si le hablas bien. La fundó [[Ichigo Saitou]] y la mantiene en pie [[Miyako Saitou]].

Todo lo que entra sale hacia [[B-Komachi]]: vestuario, estudio, alquileres. Si el Domo sale bien, será una agencia de verdad. Si sale mal, no habrá agencia.
`,"Oshi-no-Ko/lore_publico/Facciones/Semanario Geki.md":`---
titulo: Semanario Geki
tipo: faccion
aliases:
  - el Geki
  - Geki
resumen: Revista de escándalos. Paga bien, comprueba lo justo y no olvida una cara.
---

# Semanario Geki

Sale los jueves. Vive de lo que los demás callan. Su redactora jefe, Orie Kanda, tiene una norma: nunca publica una mentira que se pueda demostrar.

Hace doce años publicó la historia que acabó con la carrera de Yuna Shirase. Todavía le manda una felicitación por Año Nuevo.
`,"Oshi-no-Ko/lore_publico/Lugares/Domo de Tokio.md":`---
titulo: Domo de Tokio
tipo: lugar
aliases:
  - el Domo
  - Tokyo Dome
resumen: Más de cincuenta mil asientos. Para una idol, la cima.
---

# Domo de Tokio

Quien canta aquí deja de ser una promesa. Montar el escenario lleva dos días; el alquiler se paga por adelantado y no se devuelve.

Tiene once accesos para el personal, un aparcamiento subterráneo y un pasillo larguísimo entre camerinos y escenario. Quien lo ha recorrido dice que es el único minuto del día en el que se está solo.
`,"Oshi-no-Ko/lore_publico/Lugares/Sala Lumière.md":`---
titulo: Sala Lumière
tipo: lugar
aliases:
  - Lumière
  - la sala
claves:
  - camerino
  - camerinos
  - bambalinas
  - muelle
resumen: Sala de conciertos de Shibuya. Aquí hace B-Komachi sus últimos pases antes del Domo.
---

# Sala Lumière

Mil doscientas personas de pie. Camerinos en un pasillo estrecho, un muelle de carga que da al callejón y un vigilante, el señor Baba, que se sabe de memoria todas las matrículas.

Las flores para las artistas se dejan en recepción, se apuntan en un cuaderno y pasan por la agencia antes de llegar al camerino. Esa es la norma.
`,"Oshi-no-Ko/lore_publico/Personajes/Ai Hoshino.md":`---
titulo: Ai Hoshino
tipo: personaje
aliases:
  - Ai
resumen: Centro de B-Komachi, veinte años. Dice «te quiero» como nadie y no sabe si es verdad.
apariencia: Joven de pelo morado oscuro muy largo, ojos violeta con una estrella en cada pupila, lazo en el pelo, sonrisa luminosa
---

# Ai Hoshino

Creció sin nadie que le enseñara a querer, así que aprendió a actuarlo. Lo hace tan bien que miles de personas viven un poco mejor por ello. Ella espera que un día, de tanto repetirlo, sea cierto.

Olvida los nombres, llega tarde, pone motes, se fija en todo. Nunca se queja; cuando algo le duele, sonríe un segundo más de la cuenta. Es la estrella de [[Ichigo Production]] y la persona más difícil de cuidar que existe.
`,"Oshi-no-Ko/lore_publico/Personajes/Daigo Senba.md":`---
titulo: Daigo Senba
tipo: personaje
aliases:
  - Senba
resumen: Regidor de la gira. Lleva tres años cuadrando horarios, coches y puertas de salida.
apariencia: Hombre de unos treinta y cinco años, gorra negra, auricular siempre puesto, tatuaje borroso en la muñeca, manojo de llaves al cinturón
---

# Daigo Senba

Sabe a qué hora sale cada coche y por qué puerta. Si algo funciona en una gira de [[B-Komachi]], es porque él ha dormido poco.

Bromea con todos y presta dinero para el café, aunque lleva meses con los mismos zapatos rotos. Le ha enseñado a Yuna dónde está cada cosa y cuáles no conviene tocar.
`,"Oshi-no-Ko/lore_publico/Personajes/Ichigo Saitou.md":`---
titulo: Ichigo Saitou
tipo: personaje
aliases:
  - el presidente
  - Saitou
resumen: Presidente de la agencia. Gafas de sol, voz alta y un sueño del tamaño del Domo.
apariencia: Hombre rubio teñido con gafas de sol y perilla, chaqueta llamativa, siempre con el teléfono en la mano
---

# Ichigo Saitou

Encontró a [[Ai Hoshino]] en la calle y le prometió que mentir también podía ser una forma de querer. Se ha hipotecado para pagar el concierto y no se lo ha dicho a casi nadie.

Parece un vendedor de coches. Conoce el cumpleaños de cada técnico.
`,"Oshi-no-Ko/lore_publico/Personajes/Kana Arima.md":`---
titulo: Kana Arima
tipo: personaje
aliases:
  - Kana
resumen: Niña actriz prodigio, capaz de llorar en diez segundos. Lo sabe y lo cobra.
apariencia: Niña pequeña de pelo corto rojizo con boina, ojos grandes, gesto de persona mayor muy ocupada
---

# Kana Arima

La niña del momento. Llora a la orden, corrige a los adultos y tiene agenda de ministra. Debajo hay una cría que quiere que le digan que lo ha hecho bien.

Yuna ve en ella algo que conoce demasiado. Es menor: en esta historia se la protege.
`,"Oshi-no-Ko/lore_publico/Personajes/Miyako Saitou.md":`---
titulo: Miyako Saitou
tipo: personaje
aliases:
  - Miyako
resumen: Lleva las cuentas, los contratos y, desde hace unos años, a dos niños pequeños.
apariencia: Mujer elegante de pelo castaño claro con ondas, traje entallado, pendientes, ojeras bien maquilladas
---

# Miyako Saitou

Se casó con [[Ichigo Saitou]] pensando en fiestas y acabó llevando una agencia. Es la única que lee los contratos enteros.

Va a todas partes con dos mellizos de unos tres o cuatro años, un niño rubio muy callado y una niña que se sabe todas las coreografías. Dice que son suyos y cambia de tema.
`,"Oshi-no-Ko/lore_publico/Personajes/Taishi Gotanda.md":`---
titulo: Taishi Gotanda
tipo: personaje
aliases:
  - Gotanda
  - el director
resumen: Director de cine con más talento que presupuesto. Vive con su madre y no le hace gracia que se diga.
apariencia: Hombre de unos treinta y tantos, pelo revuelto, barba de varios días, camisa abierta sobre camiseta
---

# Taishi Gotanda

Rueda lo que le dejan y sueña con lo que no. Vio a [[Ai Hoshino]] en un papel de dos frases y dijo que la cámara la quería. Desde entonces busca excusas para volver a llamarla.

Era ayudante de dirección en la última serie de Yuna Shirase, cuando ella tenía once años. Es de los pocos que se disculpó.
`,"Oshi-no-Ko/lore_publico/Reglas/Escándalos.md":`---
titulo: Escándalos
tipo: regla
aliases:
  - escándalo
  - exclusiva
  - paparazzi
resumen: Cómo nace un rumor, cuánto tarda en publicarse y qué se puede hacer mientras.
---

# Escándalos

Un rumor pasa por tres manos antes de ser noticia: quien lo ve, quien lo vende y quien lo publica. En cualquiera de las tres se puede parar, y en cada una cuesta más.

- **Comprarlo**: caro, y te apuntan como cliente.
- **Cambiarlo** por otra historia mejor.
- **Adelantarse** y contarlo tú, con tu luz y tu música.
- **Mentir**, que funciona siempre hasta el día en que deja de funcionar.
`,"Oshi-no-Ko/lore_publico/Reglas/Idols.md":`---
titulo: Idols
tipo: regla
aliases:
  - idol
  - fans
  - el fandom
resumen: "Se vende cercanía. La regla no escrita: una idol no tiene pareja, ni vida, ni días malos."
siempre: true
---

# Idols

Cantan y bailan, pero lo que se vende es la sensación de que te ven. Apretones de manos, cartas contestadas, saludos con nombre propio.

A cambio, el público pide una fantasía sin grietas: sin pareja, sin cansancio, sin opiniones. La mayoría de los fans son gente estupenda a la que una canción le salvó el año. Unos pocos creen que lo que compran es a la persona.

Cada mentira que sostiene la fantasía hay que recordarla después.
`,"Oshi-no-Ko/lore_publico/Reglas/La industria.md":`---
titulo: La industria
tipo: regla
aliases:
  - el mundo del espectáculo
  - la farándula
resumen: "Agencias, productores, favores y audiencias: quién manda y cómo se cobra."
siempre: true
---

# La industria

- **Las agencias** representan al talento, se llevan la mayor parte y ponen la cara cuando algo sale mal.
- **Los productores** reparten papeles. Se acuerdan de los favores y todavía más de los desplantes.
- **El talento** se mide en entradas, audiencias y comentarios. Ser bueno ayuda. Ser fácil de tratar ayuda más.
- Nada es gratis: una entrevista amable se paga con una exclusiva, un papel con otro papel.

En las escenas sociales, la **Imagen** es lo que de verdad se gana y se pierde. Un rumor pega más fuerte que un puñetazo.
`,"Oshi-no-Ko/lore_publico/Reglas/Límites de la mesa.md":`---
titulo: Límites de la mesa
tipo: regla
resumen: Qué se cuenta y qué no en esta historia.
siempre: true
---

# Límites de la mesa

- Los personajes menores de edad nunca entran en tramas románticas ni sexuales. Son hijos, alumnos, actores: gente a la que proteger.
- No hay escenas sexuales con nadie. El acoso y la explotación existen como amenaza y como tema, nunca como espectáculo.
- La violencia es rara, breve y pesa. Lo que importa es lo que deja detrás.
- El suicidio y las autolesiones se tratan con cuidado y sin detalles.
`,"Oshi-no-Ko/sesiones/Siete-días-para-el-Domo/Campaña.md":`---
tipo: campaña
titulo: Siete días para el Domo
rol: jugador
mecanicas:
  voces: true
  relojes: true
  atmosfera: true
  dado: true
  sugerencias: true
  mapa: true
  combate: true
personajes:
  - nombre: Yuna Shirase
    concepto: Antigua niña prodigio de la televisión, 24 años, ayudante de mánager en su primera semana
    apariencia: Mujer joven de pelo negro a la altura de los hombros, flequillo recto, ojos grises atentos, americana azul marino y zapatillas de correr
    personalidad: Eficaz, irónica y alérgica a las cámaras. Detecta una sonrisa falsa a treinta metros porque ella las inventó. Cuida a los demás para no hablar de sí misma.
    trasfondo: De los cinco a los doce años lloró por encargo en once series. Una revista publicó un reportaje sobre su familia y en un mes nadie la llamaba. Ha trabajado en una papelería, en un archivo y en un peaje. Cuando Ichigo Production le ofreció el puesto, dijo que no dos veces.
    voces:
      - nombre: La Actriz
        caracter: Teatral y exacta. Sabe qué cara toca poner y cuánto dura.
      - nombre: La Niña
        caracter: Diez años y muchas ganas de gustar. Se asusta con los flashes.
      - nombre: El Público
        caracter: Un coro cruel y enamoradizo. Comenta todo en tiempo real.
      - nombre: La Mánager
        caracter: Listas, horarios y café. Se niega a entrar en pánico antes de las seis.
---

# Siete días para el Domo

Yuna Shirase fue una niña actriz famosa y lo dejó a los doce años por un escándalo. Con veinticuatro entra de ayudante de mánager en Ichigo Production, una semana antes del concierto más importante de B-Komachi. Alguien manda flores a donde no debería saber mandarlas. La historia avanza día a día hasta el Domo, y lo que Yuna haga o deje de hacer cambia cómo acaba. Tono: drama de bambalinas, humor de oficina, amenaza que se nota antes de verse. La mentira es el tema: quién miente, para quién y a qué precio.
`,"Oshi-no-Ko/sesiones/Siete-días-para-el-Domo/Rama - Principal.md":`---
tipo: rama
id: rmy297zwk7qnw
nombre: Principal
creada: 2026-12-25T00:30:31.556Z
---

# Siete días para el Domo

<!-- turno {"id":"tmy297zwjkufb","de":"ia","fecha":"2026-12-25T00:30:31.555Z","voz":"Narrador","punto":"Rosas blancas"} -->
**▸ Narrador**

Mil doscientas personas siguen gritando al otro lado de la pared cuando la puerta del escenario escupe a B-Komachi en fila, sin aliento, con la purina pegada al cuello. Repartes toallas. Repartes agua. Alguien te da las gracias llamándote Yumi.

—¡Yuna! —Ai Hoshino es la única que acierta tu nombre, que ya es raro, porque al presidente lo llama de tres formas distintas—. ¿Me has visto en la segunda? Me he inventado media letra. ¡Media! Y han llorado igual.

Lo dice riéndose, y entra en el camerino, y tú vas detrás con la carpeta y siete cosas que hacer antes de las diez. Siete días para el Domo. Siete cosas. Te gustan los números que cuadran.

Sobre el tocador hay un ramo de rosas blancas.

No debería estar ahí. Las flores se quedan en recepción, se apuntan y pasan por tus manos; esta tarde has firmado once ramos y ninguno era blanco. La tarjeta no lleva firma. Solo una dirección, escrita con muy buena letra: un edificio de pisos, una planta, una puerta.

No conoces esa dirección. Ai sí. Lo sabes porque durante medio segundo, lo que tarda en apagarse un foco, su sonrisa se queda puesta sin nadie dentro.

—¡Qué bonitas! —dice, y vuelve a brillar entera—. ¿Me las pones en agua?

En el pasillo, Senba avisa por el auricular de que el coche espera en el muelle. Dos minutos.

<!-- hud {"estado":{"personajes":[{"nombre":"Yuna Shirase","stats":[{"nombre":"Energía","valor":9,"max":10},{"nombre":"Imagen","valor":6,"max":10},{"nombre":"Voluntad","valor":8,"max":10}],"habilidades":[{"nombre":"Cara de nada","texto":"Finge cualquier emoción y la sostiene. Cuesta 1 de Voluntad si dura más de una escena."},{"nombre":"Leer la mentira","texto":"Reconoce a quien está actuando y, a veces, qué tapa con ello."},{"nombre":"Memoria de guion","texto":"Recuerda palabra por palabra lo que lee o escucha una vez."},{"nombre":"Contactos oxidados","texto":"Medio plató la recuerda de niña. Un favor por persona, y no siempre de buena gana."}],"inventario":["Carpeta con el plan del día","Móvil de la agencia","Pase de acceso total","Cinta adhesiva","Caramelos para la garganta"],"estados":[{"nombre":"Primera semana","tipo":"mental","efecto":"Todavía hay cosas que nadie le cuenta hasta que es tarde","mod":0}]}],"relojes":[{"nombre":"Días para el Domo","segmentos":7,"lleno":1,"descripcion":"Si se llena, amanece el día del concierto","oculto":false},{"nombre":"El ramo blanco","segmentos":6,"lleno":1,"descripcion":"Avanza cuando la amenaza se deja pasar. Si se llena, alguien llama a la puerta de Ai la mañana del concierto","oculto":true}],"escena":{"lugar":"Sala Lumière, pasillo de camerinos","momento":"21:35, siete días antes del Domo"},"tono":"calma","codex":[],"revelados":[],"notas":[],"mapa":{"escala":35,"manual":false,"nota":"El pasillo une los camerinos con el escenario. La recepción queda al otro lado de la sala; el muelle da a un callejón sin cámaras.","zonas":[{"nombre":"Escenario","x":3,"y":4,"ancho":34,"alto":26,"tipo":"normal"},{"nombre":"Pasillo","x":38,"y":24,"ancho":59,"alto":12,"tipo":"normal"},{"nombre":"Camerino","x":48,"y":4,"ancho":24,"alto":19,"tipo":"cobertura"},{"nombre":"Recepción","x":3,"y":38,"ancho":28,"alto":18,"tipo":"normal"},{"nombre":"Muelle","x":76,"y":38,"ancho":21,"alto":18,"tipo":"salida"}],"fichas":[{"nombre":"Yuna Shirase","bando":"jugador","x":56,"y":27,"nota":"","oculta":false,"movida":false},{"nombre":"Ai Hoshino","bando":"aliado","x":60,"y":13,"nota":"quitándose los pendientes","oculta":false,"movida":false},{"nombre":"Daigo Senba","bando":"neutral","x":82,"y":31,"nota":"hablando por el auricular","oculta":false,"movida":false},{"nombre":"Señor Baba","bando":"neutral","x":14,"y":46,"nota":"en recepción, con el cuaderno","oculta":false,"movida":false}]},"combate":null}} -->
`}};Object.keys(th);async function nh(e){let t=e.rutas();for(let[n,r]of Object.entries(th))if(!t.some(e=>e.startsWith(`${n}/`)))for(let[t,n]of Object.entries(r))await e.modificar(t,e=>e===void 0?n:void 0,{motivo:`ejemplo`})}var $=e=>new Promise((t,n)=>{e.onsuccess=()=>t(e.result),e.onerror=()=>n(e.error)}),rh=e=>new Promise((t,n)=>{e.oncomplete=()=>t(),e.onabort=()=>n(e.error),e.onerror=()=>n(e.error)});async function ih(e=`omnirp`){let t=indexedDB.open(e,1);t.onupgradeneeded=()=>{t.result.createObjectStore(`archivos`),t.result.createObjectStore(`kv`),t.result.createObjectStore(`descartes`,{autoIncrement:!0})};let n=await $(t);return n.onversionchange=()=>n.close(),n}var ah=e=>({leer:t=>$(e.transaction(`kv`).objectStore(`kv`).get(t)),async escribir(t,n){let r=e.transaction(`kv`,`readwrite`);r.objectStore(`kv`).put(n,t),await rh(r)}}),oh=class{constructor(e,t){this.db=e,this.alCambiar=t,this.archivos=new Map,this.colas=new Map,this.canal=new BroadcastChannel(`omnirp`),this.canal.onmessage=async({data:e})=>{await this.releer(e),t({ruta:e,motivo:`fuera`})}}async iniciar(){let e=this.db.transaction(`archivos`).objectStore(`archivos`),[t,n]=await Promise.all([$(e.getAllKeys()),$(e.getAll())]);return t.forEach((e,t)=>this.archivos.set(e,n[t])),this}async releer(e){let t=await $(this.db.transaction(`archivos`).objectStore(`archivos`).get(e));return t?this.archivos.set(e,t):this.archivos.delete(e),t}rutas(){return[...this.archivos.keys()]}leer(e){return this.archivos.get(e)?.texto}fecha(e){return this.archivos.get(e)?.fecha??0}enCola(e,t){if(navigator.locks)return navigator.locks.request(`omnirp:${e}`,t);let n=(this.colas.get(e)??Promise.resolve()).catch(()=>{}).then(t);return this.colas.set(e,n),n}modificar(e,t,{motivo:n=`edicion`}={}){if(ss(e),!J(e))throw F(400,`La app no toca ese archivo`);return this.enCola(e,async()=>{let r=await this.releer(e),i=await t(r?.texto);if(i==null||i===r?.texto)return r?.texto;let a={texto:i,fecha:Date.now()},o=this.db.transaction(`archivos`,`readwrite`);return o.objectStore(`archivos`).put(a,e),await rh(o).catch(e=>{throw e?.name===`QuotaExceededError`?F(507,`No queda espacio en el navegador para guardar. Exporta tus partidas y libera sitio.`):e}),this.archivos.set(e,a),this.canal.postMessage(e),this.alCambiar({ruta:e,motivo:n}),i})}borrar(e,{motivo:t=`descarte`}={}){return this.enCola(e,async()=>{let n=this.db.transaction([`archivos`,`descartes`],`readwrite`);this.leer(e)!==void 0&&n.objectStore(`descartes`).add({ruta:e,texto:this.leer(e),fecha:Date.now()}),n.objectStore(`archivos`).delete(e),await rh(n),this.archivos.delete(e),this.canal.postMessage(e),this.alCambiar({ruta:e,motivo:t})})}};async function sh(e){let t=await ih(),n=ah(t),r=await new oh(t,e).iniciar(),i=new eu(e=>n.escribir(`ajustes`,structuredClone(e))).cargar(await n.leer(`ajustes`)),a=new um({almacen:r,ajustes:i,proveedores:cn(),spotify:new sl({ajustes:i}),retratos:new dt,nube:new du({almacen:r,ajustes:i,kv:n,aparato:`Móvil`})});navigator.storage?.persist?.().catch(()=>{});let o=!r.rutas().length;await n.leer(`universos`)||(await nh(r),await n.escribir(`universos`,1)),await n.leer(`player`)||(await eh(r),await n.escribir(`player`,1)),await n.leer(`estrenada`)||(o&&await nu(r),await n.escribir(`estrenada`,!0));let s=new URLSearchParams(location.search);return s.has(`state`)&&(s.has(`code`)||s.has(`error`))&&(history.replaceState(null,``,location.pathname+location.hash),await a.spotifyTerminar({code:s.get(`code`),state:s.get(`state`),error:s.get(`error`)}).then(()=>e({ruta:``,motivo:`spotify`}),t=>e({ruta:``,motivo:`spotify`,error:t.message}))),a}export{sh as arrancar};