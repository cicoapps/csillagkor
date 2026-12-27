/* ---------- Napi üzenet: a mai ég a kettőtök képletéhez képest. A szövegek: napi-szovegek.js ---------- */
const INE={Kos:"a Kosban",Bika:"a Bikában",Ikrek:"az Ikrekben","Rák":"a Rákban","Oroszlán":"az Oroszlánban","Szűz":"a Szűzben","Mérleg":"a Mérlegben","Skorpió":"a Skorpióban",Nyilas:"a Nyilasban",Bak:"a Bakban","Vízöntő":"a Vízöntőben",Halak:"a Halakban"};
const VELE={o:{sun:"Napjával",moon:"Holdjával",mercury:"Merkúrjával",venus:"Vénuszával",mars:"Marsával"},te:{sun:"Napoddal",moon:"Holdaddal",mercury:"Merkúroddal",venus:"Vénuszoddal",mars:"Marsoddal"}};
const KIE={par:"a párod",gyerek:"a gyereked",szulo:"a szülőd",testver:"a testvéred",barat:"a barátod",munkatars:"a munkatársad",egyeb:"az ő"};
const ALL={c:"együtt áll",h:"jó szögben áll",t:"feszült szögben áll",o:"szemben áll"};
let NAP_ELTOLAS=0; // csak a próbaváltozat lépteti
const DAYMS=864e5,CIKLUS=84;
function nowD(){const d=new Date();d.setDate(d.getDate()+NAP_ELTOLAS);return d}
function dayStr(d){return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")}
function today(){return dayStr(nowD())}
function dayNum(s){return Date.parse(s+"T00:00:00Z")/DAYMS}
function hashStr(s){let h=7;for(const c of String(s))h=(h*31+c.charCodeAt(0))>>>0;return h}
const SKY={};
function skyOf(n){return SKY[n]||(SKY[n]=birthChart(new Date(n*DAYMS).toISOString().slice(0,10),"12:00",["",0,0,"Europe/Budapest"],false))}

function groupOf(p){
  if(p.rel==="gyerek"){
    const b=new Date(p.d);b.setFullYear(b.getFullYear()+4);if(b>nowD())return "kicsi";
    b.setFullYear(b.getFullYear()+14);return b>nowD()?"gyerek":"kozel";
  }
  return {par:"par",szulo:"szulo",testver:"kozel",barat:"kozel"}[p.rel]||"munka";
}
// A mai bolygók szögei a két képlethez. A Hold egy nap alatt 13 fokot halad, a többi alig, ezért náluk szűkebb a határ.
function hitsOf(n,A,B){
  const sky=skyOf(n),out=[];
  for(const tr of ["moon","sun","mercury","venus"])for(const [who,C] of [["o",B],["te",A]])for(const pl of ["sun","moon","mercury","venus","mars"]){
    if(C[pl]==null)continue;
    let d=Math.abs(sky[tr]-C[pl]);if(d>180)d=360-d;
    for(const [ang,,k] of ASPECTS){const x=Math.abs(d-ang);if(x<=(tr==="moon"?6.6:1))out.push({tr,who,pl,k,x})}
  }
  return out.sort((a,b)=>a.x-b.x);
}
// Pihenőnap: a Hold szorosan feszült szögben áll valamelyikőtök Napjával, Holdjával vagy Merkúrjával. Két egymást követő nap sosem az.
// A te bolygóid közül emberenként csak egy számít (idx: hányadik a körben), különben mindenkinél ugyanaz az üzenet jelenne meg.
function tenseOf(n,A,B,idx){return hitsOf(n,A,B).find(h=>h.tr==="moon"&&(h.k==="t"||h.k==="o")&&h.x<=2&&(h.who==="o"?NAPI.piheno.o[h.pl]:h.pl===["moon","sun","mercury"][idx%3]))}
function restOf(n,A,B,idx){const h=tenseOf(n,A,B,idx);return h&&!tenseOf(n-1,A,B,idx)?h:null}
// A ciklus elejétől végigszámolja a napokat, hogy mindig a legrégebben látott szöveg jöjjön. Így mentés nélkül is minden eszközön ugyanaz.
function pickText(n,A,B,g,h,idx){
  const T=NAPI.tett[g],seen={},start=n-((n+h)%CIKLUS);let res;
  for(let i=start;i<=n;i++){
    if(restOf(i,A,B,idx))continue;
    const good=hitsOf(i,A,B).filter(x=>x.k==="c"||x.k==="h"),c=[];
    for(const pl in T)T[pl].forEach((t,j)=>c.push({id:g+"-"+pl+"-"+(j+1),t,hit:good.find(x=>x.pl===pl)}));
    c.sort((a,b)=>(seen[a.id]||0)-(seen[b.id]||0)||hashStr(a.id+h+start)-hashStr(b.id+h+start));
    // Ami egy héten belül már volt, helyette inkább olyan jöjjön, amelyhez ma nincs égi állás.
    res=c.find(x=>x.hit&&!(i-seen[x.id]<7))||{...c[0],hit:null};seen[res.id]=i;
  }
  return res;
}
function skyTxt(n,hit,p){
  if(!hit)return "Ma a Hold "+INE[SIGNS[sIdx(skyOf(n).moon)].n]+" jár";
  const w=hit.who==="te"?"a te":p.nick||KIE[p.rel]||"az ő";
  return "A "+PLN[hit.tr]+" "+ALL[hit.k]+" "+w+" "+VELE[hit.who][hit.pl];
}

/* A választott téma az ember adatai között van: foc={k:téma, s:a saját mondata, ha beírta, p:{téma:[hány lépés van meg, melyik napon lett kész az utolsó]}} */
function topicsOf(p){const g=groupOf(p);return Object.keys(NAPI.temak).filter(k=>NAPI.temak[k].kinek.includes(g))}
function topicOf(p){const k=p.foc&&p.foc.k;return k&&topicsOf(p).includes(k)?k:""}
function stepOf(p){ // done: a mai lépésre már válaszolt; i: a mai lépés sorszáma 0-tól
  const s=(p.foc&&p.foc.p&&p.foc.p[topicOf(p)])||[0,""],done=s[0]>0&&s[1]===today();
  return {i:done?s[0]-1:s[0],done};
}
// A beírt mondathoz a legtöbb egyező szó alapján keres témát. Minden a készüléken fut, a szöveg nem megy külső szolgáltatáshoz.
function wordHits(list,s){const t=" "+fold(s).replace(/[^a-z0-9]+/g," ")+" ";return list.reduce((n,w)=>n+(t.includes(" "+(w.endsWith("$")?w.slice(0,-1)+" ":w))?w.length:0),0)}
function inDanger(p){return !!(p.foc&&p.foc.s)&&wordHits(NAPI.sajat.veszely,p.foc.s)>0}
function matchTopic(p,s){
  if(wordHits(NAPI.sajat.veszely,s))return "";
  let best="",n=0;for(const k of topicsOf(p)){const x=wordHits(NAPI.temak[k].szavak,s);if(x>n){n=x;best=k}}
  return best;
}
function withOwn(p,s){const k=matchTopic(p,s);return {...withTopic(p,k),foc:{...withTopic(p,k).foc,s}}}
function withTopic(p,k,restart){
  const old=(p.foc&&p.foc.p)||{};
  return {...p,foc:{k,...(restart&&p.foc.s?{s:p.foc.s}:{}),p:restart?{...old,[k]:[0,""]}:old}};
}
function withAnswer(p,a){
  const k=topicOf(p),{i}=stepOf(p);if(!k)return p;
  return {...p,foc:{...p.foc,p:{...p.foc.p,[k]:a==="nem"?[i,""]:[i+1,today()]}}};
}
// {id, sky, why, act, ask, rest, step, finished}
function dailyFor(p,A,B,idx){
  const n=dayNum(today()),h=hashStr(p.id),g=groupOf(p),k=topicOf(p),T=k&&NAPI.temak[k],s=k?stepOf(p):null,r=restOf(n,A,B,idx);
  const finished=!!T&&s.i>=T.lepesek.length,on=T&&!finished,pick=a=>a[(n+h)%a.length];
  // Az első lépés a választás napján mindig megjelenik, pihenőnapon is.
  if(r&&!(on&&(s.done||s.i===0))){
    const sky=skyTxt(n,r,p);
    if(on)return {id:k+"-piheno",sky,why:"Ma pihenőnap van.",act:pick(T.piheno),rest:true};
    const t=g==="kicsi"?NAPI.piheno.kicsi:NAPI.piheno[r.who][r.pl];
    return {id:"piheno-"+r.who+"-"+r.pl,sky,why:t[0],act:t[1],rest:true,finished};
  }
  if(on){
    const t=T.lepesek[s.i],hit=hitsOf(n,A,B).find(x=>x.k==="c"||x.k==="h");
    return {id:k+"-"+(s.i+1),sky:skyTxt(n,hit,p),why:t[0],act:t[1],ask:t[2],step:T.n+", "+(s.i+1)+". lépés (összesen "+T.lepesek.length+")",last:s.i===T.lepesek.length-1};
  }
  const c=pickText(n,A,B,g,h,idx),W=NAPI.ok,why=!c.hit?W.csend:((c.hit.who==="o"&&W[g])||W[c.hit.who])[c.hit.pl];
  return {id:c.id,sky:skyTxt(n,c.hit,p),why:pick(why),act:c.t[0],ask:c.t[1],finished};
}
