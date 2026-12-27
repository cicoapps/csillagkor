/* ---------- Csillagkör nyilvános változat ---------- */
// Élesítéskor ide kerül a Firebase-projekt beállítása. Amíg null, előnézeti módban fut (helyi mentés).
const FIREBASE_CONFIG=(location.hostname.endsWith("github.io")||location.hostname==="localhost")?{
  apiKey:"AIzaSyC6q9eAsC9YOV-IiHSwH7yrnvVMtVtMOB0",
  authDomain:"csillagkor-af8fa.firebaseapp.com",
  projectId:"csillagkor-af8fa",
  storageBucket:"csillagkor-af8fa.firebasestorage.app",
  messagingSenderId:"393702512451",
  appId:"1:393702512451:web:f7e7253130f331bfd901f6"
}:null;
const SITE="cicoapps.github.io/csillagkor";       // élesítéskor a nyilvános cím, pl. galaxynobi-eng.github.io/csillagkor
const FREE_LIMIT=3;
const HUN=["Budapest",47.4979,19.0402,"Europe/Budapest"];
const SHORT={par:"Párod",gyerek:"Gyereked",szulo:"Szülőd",testver:"Testvéred",barat:"Barátod",munkatars:"Munkatársad",egyeb:"Ő"};
const SHARE_T={par:"Én és a párom",gyerek:"Én és a gyerekem",szulo:"Én és a szülőm",testver:"Én és a testvérem",barat:"Én és a barátom",munkatars:"Én és a munkatársam",egyeb:"Én és ő"};
const NUMW=["nulla","egy","két","három","négy","öt","hat","hét","nyolc","kilenc","tíz"];
const ELN={"tűz":"Tűz","föld":"Föld","levegő":"Levegő","víz":"Víz"};
const MOON_D={"tűz":"Hevesen, lelkesen érzel.","föld":"Biztonságra és nyugalomra vágysz.","levegő":"Beszélgetve dolgozod fel az érzéseidet.","víz":"Mélyen, ösztönösen érzel."};
const PTN={par:["Szerelem és szenvedély","Kommunikáció és viták","Hosszú távú kilátások","Napi üzenet rólatok"],other:["Érzelmi kötődés","Kommunikáció és viták","Közös jövő","Napi üzenet rólatok"]};
const FILL="a csillagok itt egy olyan kapcsolódást mutatnak, amelyről ritkán beszéltek, pedig a hétköznapjaitokat is alakítja";
const reduced=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;
function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c])}
function lsGet(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}}
function lsSet(k,v){try{v==null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(v))}catch(e){}}

/* ---------- Tárolás és belépés ---------- */
const S={fb:!!FIREBASE_CONFIG&&typeof firebase!=="undefined",auth:null,db:null,user:null,data:null,pending:null,loadErr:false,me:null};
// Éles oldal, de a Firebase nem töltődött be (nincs net, vagy valami blokkolja): ilyenkor nincs belépés és mentés.
S.off=!!FIREBASE_CONFIG&&!S.fb;
const OFF_MSG="A fiókokat most nem érjük el. Ellenőrizd az internetkapcsolatot, és töltsd újra az oldalt.";
const SAVE_ERR="Most nem sikerült menteni. Ellenőrizd az internetkapcsolatot, és próbáld újra.";
// A Firestore net nélkül a végtelenségig várna, ezért időkorlátot kap.
function inTime(p){return new Promise((ok,no)=>{const t=setTimeout(()=>no(new Error("timeout")),12000);p.then(v=>{clearTimeout(t);ok(v)},e=>{clearTimeout(t);no(e)})})}
if(S.fb){firebase.initializeApp(FIREBASE_CONFIG);S.auth=firebase.auth();S.db=firebase.firestore();S.auth.languageCode="hu"}
function ev(name,v,m){
  if(!S.fb)return;
  const d={e:String(name).slice(0,30),k:relType(),v:String(v==null?"":v).slice(0,40),t:firebase.firestore.FieldValue.serverTimestamp()};
  if(m)d.m=String(m).slice(0,400);
  try{S.db.collection("events").add(d).catch(()=>{})}catch(e){}
}
function emptyData(){return {me:"",people:[],consentAt:new Date().toISOString()}}
async function loadData(){
  if(!S.fb)return lsGet("ck_data")||emptyData();
  const snap=await inTime(S.db.collection("users").doc(S.user.uid).get());
  return snap.exists?snap.data():emptyData();
}
// A képernyőn látott adat csak sikeres mentés után változik meg.
async function saveData(next){
  if(!S.fb)lsSet("ck_data",next);
  else{
    if(navigator.onLine===false)throw new Error("offline");
    await inTime(S.db.collection("users").doc(S.user.uid).set(next));
  }
  S.data=next;
}
async function signedIn(u){
  S.user=u;S.data=null;S.loadErr=false;lsSet("ck_in",1);
  if(VIEW==="home")render();
  let d;
  try{d=await loadData()}catch(e){
    // Betöltési hibánál tilos üres körrel folytatni: a következő mentés felülírná a valódi adatokat.
    if(S.user!==u)return;
    S.loadErr=true;if(S.pending)lsSet("ck_pending",S.pending);
    goHome();render();return;
  }
  if(S.user!==u)return;
  S.data=d;
  const p=S.pending||lsGet("ck_pending");S.pending=null;
  if(!p){lsSet("ck_pending",null);if(S.toCircle)goHome();S.toCircle=false;render();return}
  // Belépés előtt elemzett ember: elmentjük, és az ő oldalán maradunk.
  if(!S.data.me)S.me={d:p.d1,t:(p.o1&&p.o1.t)||"",c:(p.o1&&p.o1.c)||null};
  const q={nick:p.nick||"",rel:p.rel,relx:p.relx||"",d:p.d2,t:(p.o2&&p.o2.t)||"",c:(p.o2&&p.o2.c)||null};
  const old=sameData(q);let r=old?"dup":await savePerson(q);
  if(S.user!==u)return;
  lsSet("ck_pending",r==="fail"?p:null);
  openPerson(old||(typeof r==="object"?r:q),VIEW==="result");
  if(r==="fail")saveMsg(SAVE_ERR);
}
function notice(t){const m=$("notice");m.hidden=!t;m.textContent=t||""}
// Kilépés és fióktörlés után ne maradjon személyes adat a képernyőn.
function clearForm(){
  LAST=null;DRAFT=null;S.me=null;S.pending=null;lsSet("ck_pending",null);lsSet("ck_nap",null);OWN_OPEN.clear();
  fillMe(null);fillPerson(null);$("people").innerHTML="";$("meTxt").textContent="";
  goHome();render();
}
function signedOut(){S.user=null;S.data=null;S.loadErr=false;lsSet("ck_in",null);if(VIEW==="form"&&MODE!=="first")goHome();render()}
if(S.fb){
  S.auth.onAuthStateChanged(u=>u?signedIn(u):signedOut());
  if(S.auth.isSignInWithEmailLink(location.href)){
    const em=lsGet("ck_email");
    if(em)S.auth.signInWithEmailLink(em,location.href).then(()=>{lsSet("ck_email",null);history.replaceState(history.state,"",location.pathname)}).catch(()=>openAuth("A belépőlink lejárt vagy már felhasználtad. Kérj újat."));
    else openAuth("Add meg még egyszer az e-mail-címedet, és nyomd meg a gombot a belépéshez.");
  }
}else if(S.off){
  $("previewNote").hidden=false;
  $("previewNote").textContent=OFF_MSG+" Az eredményt így is megnézheted, de a köröd és a mentés csak kapcsolattal működik.";
}else{
  $("previewNote").hidden=false;
  const u=lsGet("ck_user");if(u)Promise.resolve().then(()=>signedIn(u));
}

const POPUP_HELP="Ha a Google ablaka fehér maradt, zárd be, és nyisd meg az oldalt közvetlenül a Chrome-ban vagy a Safariban. Vagy kérj lent belépőlinket e-mailben.";
function openAuth(msg){
  $("auth").hidden=false;const m=$("authMsg");m.hidden=!msg;m.style.color="var(--muted)";m.textContent=msg||"";
  setTimeout(()=>$("agree").focus(),50);
}
function authErr(t){const m=$("authMsg");m.hidden=false;m.style.color="var(--tense)";m.textContent=t}
function needAgree(){if($("agree").checked)return true;authErr("Előbb fogadd el az adatkezelési tájékoztatót.");return false}
$("gLogin").addEventListener("click",async()=>{
  if(!needAgree())return;
  if(S.off){authErr(OFF_MSG);return}
  if(!S.fb){lsSet("ck_user",{email:"elonezet@pelda.hu"});$("auth").hidden=true;ev("regisztracio","google");signedIn({email:"elonezet@pelda.hu"});return}
  // Beépített böngészőben (Messenger, Facebook) a Google ablaka fehéren elakadhat, és ilyenkor hiba sem érkezik.
  const slow=setTimeout(()=>authErr(POPUP_HELP),8000);
  try{await S.auth.signInWithPopup(new firebase.auth.GoogleAuthProvider());$("auth").hidden=true;ev("regisztracio","google")}
  catch(e){if(e.code!=="auth/cancelled-popup-request")authErr(/closed-by-user/.test(e.code)?POPUP_HELP:"A Google-belépés nem sikerült. Próbáld az e-mailes belépőlinket.")}
  finally{clearTimeout(slow)}
});
$("mLogin").addEventListener("click",async()=>{
  if(!needAgree())return;
  if(S.off){authErr(OFF_MSG);return}
  const em=$("email").value.trim();
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em)){authErr("Ellenőrizd az e-mail-címet.");return}
  if(!S.fb){lsSet("ck_user",{email:em});$("auth").hidden=true;ev("regisztracio","email");signedIn({email:em});return}
  try{
    if(S.auth.isSignInWithEmailLink(location.href)){await S.auth.signInWithEmailLink(em,location.href);history.replaceState(history.state,"",location.pathname);$("auth").hidden=true;return}
    lsSet("ck_email",em);if(S.pending)lsSet("ck_pending",S.pending);
    await S.auth.sendSignInLinkToEmail(em,{url:location.origin+location.pathname,handleCodeInApp:true});
    const m=$("authMsg");m.hidden=false;m.style.color="var(--good)";m.textContent="Elküldtük a belépőlinket. Nyisd meg a levelet ezen a telefonon, és koppints a linkre. Ha nem látod, nézd meg a spam mappát is.";
    ev("regisztracio","email_link");
  }catch(e){authErr("Most nem sikerült elküldeni. Próbáld újra pár perc múlva.")}
});
// Sima belépésnél semmi nem kerül be a körbe, csak betöltjük.
$("loginBtn").addEventListener("click",()=>{S.pending=null;lsSet("ck_pending",null);S.toCircle=true;notice("");openAuth("")});
$("authX").addEventListener("click",()=>{S.toCircle=false;$("auth").hidden=true});
$("toPrivacy").addEventListener("click",()=>{$("auth").hidden=true;$("adatok").open=true});

/* ---------- Számítás ---------- */
function noonChart(d){const c=birthChart(d,"12:00",HUN,false);delete c.moon;return c}
function moonSigns(d){
  const at=t=>sIdx(norm(Astronomy.EclipticGeoMoon(Astronomy.MakeTime(localToUtc(d,t,HUN[3]))).lon));
  const a=at("00:00"),b=at("23:59");return a===b?[a]:[a,b];
}
function chartOf(d,o){const t=o&&o.t,c=(o&&o.c)||HUN;const ch=birthChart(d,t||"12:00",c,!!t);if(!t)delete ch.moon;return ch}
function compute(d1,d2,o1,o2){
  const A=chartOf(d1,o1),B=chartOf(d2,o2),found=[];
  for(const [pa,pb,th,w] of PAIRS){if(A[pa]==null||B[pb]==null)continue;const a=aspectOf(A[pa],B[pb]);if(a)found.push({pa,pb,th,w,...a})}
  const sa=SIGNS[sIdx(A.sun)],sb=SIGNS[sIdx(B.sun)];
  let score=62+({harm:12,same:8,tense:0})[elClass(sa.e,sb.e)];
  for(const f of found)score+=({c:7,h:6,o:1,t:-4})[f.k]*f.w;
  found.sort((x,y)=>y.w-x.w||y.exact-x.exact);
  return {A,B,found,sa,sb,score:Math.round(Math.max(35,Math.min(97,score)))};
}
const RELM={par:"A párom",gyerek:"A gyerekem",szulo:"A szülőm",testver:"A testvérem",barat:"A barátom",munkatars:"A munkatársam",egyeb:"Egyéb"};
function nameOf(p){return p.nick||(p.rel==="egyeb"?(p.relx||"Ő"):SHORT[p.rel])}
function relOf(p){return p.rel==="egyeb"?(p.relx||"Egyéb"):RELM[p.rel]}
function dateTxt(o){return o.d.replace(/-/g,". ")+"."+(o.t?" · "+o.t:"")+(o.c?" · "+o.c[0]:"")}
function getMe(){return S.data&&S.data.me?{d:S.data.me,t:S.data.meT||"",c:S.data.meC||null}:S.me}
function isFull(){return !!S.data&&S.data.people.length>=FREE_LIMIT}
function validDate(v){if(!/^\d{4}-\d{2}-\d{2}$/.test(v))return false;const y=+v.slice(0,4);return y>=1920&&new Date(v)<=new Date()}

/* ---------- Nézetek: a köröm (home), űrlap (form), egy ember elemzése (result) ---------- */
// Vendégnél a kezdőlap maga az űrlap; belépve a mentett emberek listája.
let LAST=null,VIEW="home",MODE="first",EDIT=null,DRAFT=null;
function render(){
  const home=VIEW==="home",waiting=S.fb&&!S.user&&lsGet("ck_in"),list=home&&(S.user||waiting),form=VIEW==="form"||(home&&!list);
  if(home&&!list)MODE="first";
  $("circle").hidden=!list;$("form").hidden=!form;$("out").hidden=VIEW!=="result";
  $("loginBar").hidden=!(home&&!list&&!S.off);
  const inner=!home;document.querySelector(".app").classList.toggle("inner",inner);
  $("backBtn").hidden=!inner;$("backBtn").textContent=VIEW==="form"&&(MODE==="edit"||MODE==="me")&&LAST?"‹ Vissza":S.user?"‹ A köröm":"‹ Vissza";
  if(list)renderCircle();if(form)renderForm();if(VIEW==="result")renderState();
}
// A telefon Vissza gombja is a nézetek között lép.
function depth(){return (history.state&&history.state.n)||0}
function go(v,replace){
  stash();const n=depth();VIEW=v;notice("");
  const st={v,n:replace?n:n+1};replace?history.replaceState(st,""):history.pushState(st,"");
  render();top0();
}
function goHome(){stash();const n=depth();VIEW="home";notice("");if(n>0)history.go(-n);render();top0()}
function goBack(){if(depth()>1)history.back();else goHome()}
function top0(){scrollTo(0,0);const h=[...document.querySelectorAll("#circle h2,#formTitle,#pName")].find(x=>x.offsetParent);if(h)h.focus({preventScroll:true})}
addEventListener("popstate",e=>{
  const v=(e.state&&e.state.v)||"home";if(v===VIEW)return;
  stash();VIEW=v==="result"&&!LAST||v==="form"&&!(MODE==="new"||MODE==="first"&&S.user)?"home":v;
  if(VIEW==="form")fillPerson(DRAFT);
  render();top0();
});
if(!(history.state&&history.state.v==="home"))history.replaceState({v:"home",n:0},"");

/* ---------- Űrlap ---------- */
function fillMe(o){$("d1").value=o?o.d:"";setTime(1,o&&o.t);setPlace(1,findPlace(o&&o.c))}
function fillPerson(p){
  $("rel").value=p?p.rel:"par";$("relx").value=p?p.relx||"":"";$("nick").value=p?p.nick||"":"";
  $("d2").value=p?p.d:"";setTime(2,p&&p.t);setPlace(2,findPlace(p&&p.c));relUI();
  if(p&&p.ct)$("c2").value=p.ct;if(p&&p.u){$("u2").checked=true;$("t2").disabled=true}
}
function relUI(){$("relxw").hidden=$("rel").value!=="egyeb"}
// A félbehagyott új embert megőrizzük, amíg nem mentik el vagy nem nyomnak Mégsemet.
function stash(){
  if(VIEW!=="form"||(MODE!=="new"&&MODE!=="first")||!S.user)return;
  const v=id=>$(id).value.trim();
  DRAFT=v("d2")||v("nick")||v("t2")||v("c2")?{rel:$("rel").value,relx:v("relx"),nick:v("nick"),d:v("d2"),t:v("t2"),c:SEL[2]?[SEL[2].n,SEL[2].lat,SEL[2].lon,SEL[2].tz]:null,ct:v("c2"),u:$("u2").checked}:null;
}
function openForm(mode,p){
  stash();VIEW="_";MODE=mode;EDIT=mode==="edit"?p:null;
  if(mode==="me")fillMe(getMe());else{fillPerson(mode==="edit"?p:DRAFT);if(mode==="first")fillMe(getMe())}
  $("formerr").hidden=true;$("dupBox").hidden=true;go("form");
}
function startNew(){
  if(!S.user){fillPerson(null);goHome();setTimeout(()=>$("youBox").scrollIntoView({behavior:reduced()?"auto":"smooth"}),60);return}
  openForm(getMe()?"new":"first");
}
function renderForm(){
  const guest=!S.user,full=isFull(),m=MODE,save=!guest&&S.data&&!full;
  $("meBox").hidden=m==="new"||m==="edit";$("youBox").hidden=m==="me";
  $("youWho").hidden=m!=="first";
  $("formTitle").hidden=guest&&m==="first";
  $("formTitle").textContent=m==="me"?"A te adataid":m==="edit"?nameOf(EDIT)+" adatai":"Új ember";
  $("formGo").disabled=false;
  $("formGo").textContent=m==="me"||(m==="edit"&&EDIT.id)?"Mentem a módosítást":save?"Mentés és elemzés":"Mutasd, mit súgnak a csillagok";
  $("formTry").hidden=!(save&&m==="new");
  $("formCancel").hidden=guest&&m==="first";
  const N=$("formNote");N.hidden=m==="me"||m==="edit";
  N.textContent=guest?"Regisztráció nélkül is megnézheted, és semmit nem mentünk el.":full?"A köröd betelt ("+FREE_LIMIT+" ember), ezért ezt most csak megnézni tudod. Ha valakit törölsz a körödből, helyet csinálsz.":save?"Az elemzés bekerül a körödbe, és bármikor újra megnyithatod.":"A köröd most nem érhető el, ezért ezt csak megnézni tudod.";
}
function formErr(t){$("formerr").hidden=!t;$("formerr").textContent=t||""}
// how: "" = ahogy a gomb ígéri, "try" = mentés nélkül, "twin" = azonos adatokkal is új ember
async function submitForm(how){
  formErr("");$("dupBox").hidden=true;notice("");
  const needMe=!$("meBox").hidden,needYou=!$("youBox").hidden;
  if((needMe&&!validDate($("d1").value))||(needYou&&!validDate($("d2").value))){formErr(needMe&&needYou?"Add meg mindkét születési dátumot.":"Add meg a születési dátumot.");return}
  if(typeof Astronomy==="undefined"){formErr("A számításhoz internetkapcsolat kell. Töltsd újra az oldalt.");return}
  const c1=needMe?getPlace(1):null,c2=needYou?getPlace(2):null;
  if(c1===false||c2===false){formErr("Ezt a települést nem találjuk. Válassz a listából egy közeli nagyobb várost, vagy hagyd üresen.");return}
  const tv=i=>$("u"+i).checked?"":$("t"+i).value;
  const me=needMe?{d:$("d1").value,t:tv(1),c:c1}:getMe();
  const p=needYou?{nick:$("nick").value.trim().slice(0,20),rel:$("rel").value,relx:$("rel").value==="egyeb"?$("relx").value.trim().slice(0,30):"",d:$("d2").value,t:tv(2),c:c2}:null;
  const busy=async f=>{const b=$("formGo"),t=b.textContent;b.disabled=true;b.textContent="Mentés…";try{return await f()}catch(e){formErr(SAVE_ERR);return null}finally{b.disabled=false;b.textContent=t}};
  if(MODE==="me"){
    if(S.data){if(!await busy(async()=>{await saveData({...S.data,me:me.d,meT:me.t,meC:me.c});return true}))return}else S.me=me;
    const back=depth()>1&&LAST;
    if(back){show(LAST.p);history.back()}else{goHome();notice("Az adataidat elmentettük.")}
    return;
  }
  if(MODE==="edit"){
    const q={...EDIT,...p};
    if(EDIT.id&&S.data&&!await busy(async()=>{await saveData({...S.data,people:S.data.people.map(x=>x.id===q.id?q:x)});return true}))return;
    show(q);history.back();return;
  }
  if(!S.user||!S.data||isFull()||how==="try"){if(needMe)S.me=me;endForm();openPerson(p,!!S.user);return}
  const old=how!=="twin"&&sameData(p);
  if(old){$("dupBox").hidden=false;$("dupTxt").textContent="Ilyen adatokkal már van valaki a körödben: "+nameOf(old)+".";$("dupOpen").onclick=()=>{endForm();openPerson(old,true)};return}
  S.me=me;
  const r=await busy(()=>savePerson(p));
  if(r==="fail"){formErr(SAVE_ERR);return}
  if(!r)return;
  endForm();openPerson(r,true);
}
function endForm(){if(S.user){DRAFT=null;fillPerson(null);VIEW="_"}}

/* ---------- Egy ember elemzése ---------- */
function openPerson(p,replace){show(p);ev("eredmeny",LAST.score);go("result",replace)}
function show(p){
  const me=getMe(),rt=p.rel,who=nameOf(p),o1={t:me.t,c:me.c},o2={t:p.t,c:p.c};CUR_REL=rt;
  const C=compute(me.d,p.d,o1,o2),{sa,sb,found,score}=C;
  CUR_SCORE=score;
  $("pName").textContent=who;$("pSub").textContent=(p.nick||p.rel==="egyeb"?relOf(p)+" · ":"")+dateTxt(p);
  $("legB").textContent=who;$("h2").textContent=who;$("k2l").textContent=who==="Ő"?"Az ő száma":who+" száma";
  $("pairTitle").innerHTML='<span>'+sa.g+'</span> '+sa.n+' &amp; '+sb.n+' <span>'+sb.g+'</span>';
  drawWheel(C.A,C.B,found);
  $("verdict").textContent=verdict(score);
  $("desc").textContent=rt==="par"?TEXT[key(sa.e,sb.e)]:TEXT_N[key(sa.e,sb.e)]+" "+HINT[rt][elClass(sa.e,sb.e)];
  const KA=birthNum(me.d),KB=birthNum(p.d),M=kmatch(KA.n,KB.n);
  $("k1").textContent=KA.n;$("k1t").textContent=NUM[KA.n][1];
  $("k2").textContent=KB.n;$("k2t").textContent=NUM[KB.n][1];
  $("kp").textContent=M.p+"%";
  renderChart(C,o1,o2);renderTeaser(found,who);renderMoon(me.d,p.d,who,C,o1,o2);renderSoon(found,rt);resetFb();
  LAST={score,sa,sb,rt,verdict:verdict(score),p,me};
}
function saveMsg(t){const m=$("saveMsg");m.hidden=!t;m.textContent=t||""}
// Az oldal tetején mindig látszik, hogy ez az elemzés el van-e mentve.
function renderState(){
  if(!LAST)return;const saved=!!(LAST.p.id&&S.data),st=$("pState"),full=isFull();
  st.textContent=saved?"✓ Elmentve":"Nincs elmentve";st.className="state"+(saved?" ok":"");
  $("delBtn").hidden=!saved;$("saveBtn").disabled=false;
  $("saveBtn").hidden=saved||full||!!(S.user&&!S.data);$("saveCard").hidden=!!S.user||S.off;
  saveMsg(saved?"":S.user&&!S.data?(S.loadErr?"A körödet most nem sikerült betölteni, ezért most menteni sem tudunk.":"Betöltjük a körödet…"):full?"A köröd betelt. Ingyen "+FREE_LIMIT+" embert menthetsz. Több emberhez a prémium kell, ami hamarosan indul. Ha valakit törölsz, helyet csinálsz.":"");
}

function renderTeaser(found,who){
  const n=found.length,ul=$("teaser");
  if(!n){
    $("hlTitle").textContent="Rejtett kötések";
    ul.innerHTML='<li><p class="teaser-txt">Nappali bolygóitok nem zárnak be szoros szöget egymással. Ilyenkor a Hold és az aszcendens dönti el, hol kapcsolódtok igazán. Ezt a születési időből számoljuk ki.</p></li>';
    return;
  }
  $("hlTitle").textContent="A csillagok "+(NUMW[n]||n)+" kötést rajzoltak közétek";
  ul.innerHTML=found.slice(0,1).map((f,i)=>{
    const head='<div class="top"><span class="pl">Te: '+PGLY[f.pa]+' '+PLN[f.pa]+' · '+esc(who)+': '+PGLY[f.pb]+' '+PLN[f.pb]+'</span><span class="chip '+f.k+'">'+CHIP[f.k]+'</span></div>';
    const full=aspText(f.th,f.k==="o"?"t":f.k),cut=full.search(/[,:]/),w=full.split(" ");
    const vis=cut>0&&full.slice(0,cut).split(" ").length<=8?full.slice(0,cut+1):w.slice(0,5).join(" ");
    return '<li>'+head+'<p class="teaser-txt">'+esc(vis)+' <span class="blur" aria-hidden="true">'+FILL+'</span></p></li>';
  }).join("")+(n>1?'<li class="more">+ még '+(n-1)+' kötés a teljes elemzésben</li>':'');
}

function renderMoon(d1,d2,who,C,o1,o2){
  const k1=!!o1.t,k2=!!o2.t;$("hookMoon").hidden=k1&&k2;if(k1&&k2)return;
  const box=(label,d,lon)=>{
    if(lon!=null){const g=SIGNS[sIdx(lon)];return {sure:true,h:'<div class="moon"><label>'+esc(label)+'</label><b>'+g.g+' '+g.n+'</b><div class="k">'+MOON_D[g.e]+'</div></div>'}}
    const s=moonSigns(d);
    if(s.length===1){const g=SIGNS[s[0]];return {sure:true,h:'<div class="moon"><label>'+esc(label)+'</label><b>'+g.g+' '+g.n+'</b><div class="k">'+MOON_D[g.e]+'</div></div>'}}
    const a=SIGNS[s[0]],b=SIGNS[s[1]];return {sure:false,h:'<div class="moon"><label>'+esc(label)+'</label><b>'+a.n+' <span class="q">vagy</span> '+b.n+'</b><div class="k">Ezen a napon a Hold jegyet váltott.</div></div>'}};
  const x=box("A te Holdad",d1,C.A.moon),y=box(who==="Ő"?"Az ő Holdja":who+" Holdja",d2,C.B.moon);
  $("moons").innerHTML=x.h+y.h;
  $("moonNote").textContent=(x.sure&&y.sure)
    ?"A holdjegy megvan. A teljes képhez még az aszcendens hiányzik: ez mutatja, milyennek látjátok egymást első pillantásra, és ehhez a születés órája kell."
    :"Hogy melyik a valódi holdjegy, azt a születés órája dönti el. "+(x.sure?"Kérdezd meg tőle, hány órakor született,":"Ha nem tudod a sajátodat, kérdezd meg anyukádat,")+" és pontosan kiszámoljuk.";
}
function cellOf(lon,known){if(lon==null)return '<span class="deg">'+(known?"–":"időpont kell")+'</span>';const g=SIGNS[sIdx(lon)];return '<span class="g">'+g.g+'</span>'+g.n+' <span class="deg">'+Math.floor(lon%30)+'°</span>'}
function renderChart(C,o1,o2){
  $("chartBody").innerHTML=PL.map(([k,n])=>"<tr><td>"+n+"</td><td>"+cellOf(C.A[k],!!o1.t)+"</td><td>"+cellOf(C.B[k],!!o2.t)+"</td></tr>").join("");
  const miss=!o1.t||!o2.t,noPlace=(o1.t&&!o1.c)||(o2.t&&!o2.c);
  $("chartNote").textContent=miss?"Születési időpont nélkül a Hold és az aszcendens nem számolható pontosan. A többi bolygó egy nap alatt alig mozdul, ezek így is pontosak."
    :noPlace?"Ahol nem adtál meg települést, Budapesttel számoltunk. Az aszcendenshez a születési hely is számít.":"A teljes képlet a megadott időpont és hely alapján, csillagászati pontossággal.";
  $("addTime").hidden=!miss;
}
function renderSoon(found,rt){
  const P=PTN[rt==="par"?"par":"other"],n=found.length;
  const items=[n>1?"Mind a "+n+" kötés köztetek, részletes magyarázattal":"A kötések részletes magyarázata",
    P[0]+", "+P[1].toLowerCase()+", "+P[2].toLowerCase(),"Névszám és a számaitok részletes összhangja","Több ember a körödben"];
  $("soonList").innerHTML=items.map(t=>'<li>'+esc(t)+'</li>').join("");
}

/* ---------- Értékelés ---------- */
const STXT=["","Egyáltalán nem talált","Kicsit talált","Részben talált","Nagyrészt talált","Telitalálat"];
const CH_LOW=["A jellemzés nem illik ránk","Túl általános","A százalék nem stimmel","Nem ilyen a kapcsolatunk","Túl rövid, többet várnék"];
const CH_HIGH=["Pontos a jellemzés","Tetszik a csillagkerék","A Hold és a számok","Jó a hangulata","Megmutatnám másoknak"];
let FBS=0;
function starBtns(n,cls){let h="";for(let i=1;i<=5;i++)h+='<button type="button" class="'+cls+'" data-s="'+i+'" aria-label="'+i+' – '+STXT[i]+'" aria-pressed="'+(i<=n)+'">★</button>';return h}
function resetFb(){FBS=0;$("stars").innerHTML=starBtns(0,"st");$("stxt").textContent="Koppints a csillagokra";$("fbmore").hidden=true;$("fbok").hidden=true;$("fbtxt2").value="";$("fbgo").disabled=false}
$("stars").addEventListener("click",e=>{
  const b=e.target.closest("[data-s]");if(!b)return;const n=+b.dataset.s,changedSide=(FBS>=4)!==(n>=4)||!FBS;FBS=n;
  $("stars").innerHTML=starBtns(n,"st");$("stxt").textContent=STXT[n];$("fbmore").hidden=false;$("fbok").hidden=true;
  if(changedSide){$("chipQ").textContent=n>=4?"Mi tetszett a legjobban?":"Mi nem stimmelt?";$("chips").innerHTML=(n>=4?CH_HIGH:CH_LOW).map(t=>'<button type="button" class="chipb" aria-pressed="false">'+esc(t)+'</button>').join("")}
  ev("ertekeles",n);
});
$("chips").addEventListener("click",e=>{const b=e.target.closest(".chipb");if(b)b.setAttribute("aria-pressed",b.getAttribute("aria-pressed")==="true"?"false":"true")});
$("fbgo").addEventListener("click",()=>{
  const ch=[...document.querySelectorAll('#chips .chipb[aria-pressed="true"]')].map(b=>b.textContent),t=$("fbtxt2").value.trim();
  ev("visszajelzes",FBS,(ch.join(" | ")+(t?" || "+t:"")).trim()||"-");
  $("fbmore").hidden=true;$("fbok").hidden=false;$("fbgo").disabled=true;
});
$("addTime").addEventListener("click",()=>focusTime());
[1,2].forEach(i=>{$("u"+i).addEventListener("change",()=>{const u=$("u"+i).checked;$("t"+i).disabled=u;if(u)$("t"+i).value=""});$("t"+i).addEventListener("input",()=>{if($("t"+i).value)$("u"+i).checked=false})});
function setTime(i,t){$("u"+i).checked=false;$("t"+i).disabled=false;$("t"+i).value=t||""}
// Annak az adatlapját nyitja meg, akinek hiányzik az időpontja.
function focusTime(){
  const i=LAST&&LAST.me.t?2:1;
  if(!S.user){goHome()}else if(i===1)openForm("me");else openForm("edit",LAST.p);
  $("u"+i).checked=false;$("t"+i).disabled=false;
  setTimeout(()=>{$("t"+i).scrollIntoView({block:"center"});$("t"+i).focus({preventScroll:true})},80);
}

/* ---------- Mentés a körbe ---------- */
function sameData(p){return S.data?S.data.people.find(x=>x.d===p.d&&x.rel===p.rel&&(x.relx||"")===(p.relx||"")):null}
function pendingFromLast(){const {p,me}=LAST;return {d1:me.d,d2:p.d,o1:{t:me.t,c:me.c},o2:{t:p.t,c:p.c},rel:p.rel,relx:p.relx,nick:p.nick}}
// Az elmentett embert adja vissza, vagy: "full" (betelt), "fail" (nem sikerült menteni).
async function savePerson(p){
  if(isFull())return "full";
  const me=getMe(),q={id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),rel:p.rel,relx:p.relx||"",nick:p.nick||"",d:p.d,t:p.t||"",c:p.c||null};
  try{await saveData({...S.data,me:me.d,meT:me.t||"",meC:me.c||null,people:[...S.data.people,q]})}catch(e){return "fail"}
  ev("mentes",p.rel);return q;
}
async function saveCurrent(){
  if(!LAST)return;
  if(S.off){saveMsg(OFF_MSG);scrollTo(0,0);return}
  if(!S.user){S.pending=pendingFromLast();ev("regisztracio_kattintas");openAuth("");return}
  if(!S.data||LAST.p.id)return;
  $("saveBtn").disabled=true;
  const r=await savePerson(LAST.p);
  if(typeof r==="object")LAST.p=r;
  renderState();if(r==="fail")saveMsg(SAVE_ERR);
}
$("saveBtn").addEventListener("click",saveCurrent);
$("saveBtn2").addEventListener("click",saveCurrent);
$("editBtn").addEventListener("click",()=>{if(!S.user){goHome();return}openForm("edit",LAST.p)});
$("delBtn").addEventListener("click",async()=>{
  const b=$("delBtn"),reset=()=>{b.dataset.sure="";b.textContent="Törlés"};
  if(b.dataset.sure!=="1"){b.dataset.sure="1";b.textContent="Biztosan törlöd?";setTimeout(reset,4000);return}
  reset();const p=LAST.p;
  try{await saveData({...S.data,people:S.data.people.filter(x=>x.id!==p.id)})}catch(e){saveMsg(SAVE_ERR);return}
  LAST=null;goHome();notice(nameOf(p)+" elemzését töröltük.");
});

/* ---------- A köröm: a mentett emberek listája ---------- */
function renderCircle(){
  const D=S.data,me=getMe();
  $("circleErr").hidden=!S.loadErr;$("circleLoad").hidden=!!D||S.loadErr;
  $("acctMail").textContent=S.user?"Belépve: "+(S.user.email||S.user.displayName||""):"";
  $("circleDate").textContent=nowD().toLocaleDateString("hu-HU",{year:"numeric",month:"long",day:"numeric",weekday:"long"});
  $("newCompare").hidden=!D;$("newCompare").textContent=DRAFT?"Félbehagyott elemzés folytatása":"+ Új ember";
  $("meLine").hidden=!(D&&D.me);if(D&&D.me)$("meTxt").textContent=dateTxt(me);
  const P=D?D.people:[];
  $("circleEmpty").hidden=!D||P.length>0;
  $("circleLimit").textContent=P.length?P.length+" / "+FREE_LIMIT+" ember a körödben":"";
  SHOWN=today();
  $("people").innerHTML=P.map(p=>personCard(p,me)).join("");
}
let SHOWN="";
// Reggel, az éjszakára nyitva hagyott appban is az új napi üzenet jelenjen meg.
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&VIEW==="home"&&S.data&&SHOWN!==today())render()});
// A mai válasz csak ezen a készüléken marad meg: {d:nap, a:{ember+szöveg:válasz}}
function answers(){const x=lsGet("ck_nap");return x&&x.d===today()?x:{d:today(),a:{}}}
function setAnswer(key,a){const x=answers();x.a[key]=a;lsSet("ck_nap",x)}
function answerTxt(m,a){return a?m.last&&a!=="nem"?NAPI.valaszVege:(m.step&&NAPI.valaszLepes[a])||NAPI.valasz[a]:""}
const OWN_OPEN=new Set(); // akinél épp nyitva van a saját mondat mezője
function topicBox(p,m,k,tk,id){
  const own=(p.foc&&p.foc.s)||"",open=OWN_OPEN.has(p.id),sel=own||open?"egyeb":k,opt=(v,t)=>'<option value="'+v+'"'+(v===sel?" selected":"")+'>'+esc(t)+'</option>';
  let h='<div class="topic"><label for="foc-'+id+'">Mi foglalkoztat most vele kapcsolatban?</label><select id="foc-'+id+'" data-foc>'+opt("","Csak a napi üzenet")+tk.map(x=>opt(x,NAPI.temak[x].n)).join("")+opt("egyeb",NAPI.sajat.n)+'</select>';
  if(open)h+='<form class="own" data-own novalidate><label for="own-'+id+'">Írd le egy mondatban. Nevet ne írj.</label><textarea id="own-'+id+'" maxlength="150" rows="3" placeholder="pl. Sokat vitázunk apróságokon">'+esc(own)+'</textarea>'+
    '<label class="check"><input type="checkbox" data-send> <span>Név nélkül elküldöm a fejlesztőnek is, hogy új téma lehessen belőle</span></label>'+
    '<p class="formerr" role="alert" hidden></p><div class="ovbtns"><button type="submit" class="btn">Mentem</button><button type="button" class="btn ghost" data-ownx>Mégsem</button></div></form>';
  else if(own)h+='<p class="small">Ezt írtad: „'+esc(own)+'”</p>'+(inDanger(p)?"":'<p class="small">'+(k?esc(NAPI.sajat.talalt)+'<b>'+esc(NAPI.temak[k].n)+'</b>.':esc(NAPI.sajat.nincs))+'</p>')+'<button type="button" class="linkbtn" data-ownedit>Átírom</button>';
  if(m.finished&&!open&&!inDanger(p))h+='<p class="small">Végigmentél a lépéseken. Választhatsz másik témát, vagy <button type="button" class="linkbtn" data-again>elölről kezdheted</button>.</p>';
  return h+'</div>';
}
function personCard(p,me){
  const ok=me&&typeof Astronomy!=="undefined";let sub=esc(relOf(p)),day="";
  if(ok){
    const C=compute(me.d,p.d,me,p),m=dailyFor(p,C.A,C.B,S.data.people.findIndex(x=>x.id===p.id)),k=topicOf(p),tk=topicsOf(p),id=esc(p.id);
    const a=answers().a[p.id+m.id]||(m.step&&stepOf(p).done?"igen":"");
    sub+=" · "+C.sb.g+" "+C.sb.n+" · "+C.score+"%";
    day='<p class="day">'+esc(m.sky)+'</p>'+(m.step?'<p class="step">'+esc(m.step)+'</p>':"")+'<p class="why">'+esc(m.why)+'</p>'+
      '<h4>'+(m.rest?"Ma elég ennyi":"Ezt tedd ma")+'</h4><p>'+esc(m.act)+'</p>'+
      (m.ask?'<h4>Ezt kérdezd meg</h4><p>„'+esc(m.ask)+'”</p>':"")+
      '<div class="chips fb3" role="group" aria-label="Hogy tetszett a mai üzenet?">'+[m.rest?"jo":"igen","nem","masik"].map(x=>'<button type="button" class="chipb" data-ans="'+x+'" data-msg="'+esc(m.id)+'" aria-pressed="'+(x===a)+'">'+NAPI.gomb[x]+'</button>').join("")+'</div>'+
      '<p class="ansmsg" role="status">'+esc(answerTxt(m,a))+'</p>'+
      (tk.length?topicBox(p,m,k,tk,id):"");
    if(tk.length&&inDanger(p))day='<div class="note help" role="status"><p>'+NAPI.sajat.segitseg.map(esc).join("</p><p>")+'</p></div>'+topicBox(p,m,k,tk,id);
  }
  return '<li data-id="'+esc(p.id)+'"><div class="ptop"><h3 class="pn">'+esc(nameOf(p))+'</h3><span class="ps">'+sub+'</span></div>'+day+
    (ok?'<button type="button" class="linkbtn go" data-open>Elemzés megnyitása ›</button>':"")+'</li>';
}
// Egymás után menti a módosításokat, hogy két gyors koppintás ne írja felül egymást.
let SAVING=Promise.resolve();
function changePerson(id,f){
  const u=S.user,run=async()=>{
    if(!S.data||S.user!==u)throw new Error("user");
    await saveData({...S.data,people:S.data.people.map(x=>x.id===id?f(x):x)});
  };
  const r=SAVING.then(run);SAVING=r.catch(()=>{});return r;
}
function cardOf(id){return [...$("people").children].find(x=>x.dataset.id===id)}
function redrawCard(id,sel){
  const li=cardOf(id),p=S.data&&S.data.people.find(x=>x.id===id);if(!li||!p)return;
  li.outerHTML=personCard(p,getMe());const f=cardOf(id).querySelector(sel);if(f)f.focus({preventScroll:true});
}
async function changeTopic(p,k,restart){
  try{await changePerson(p.id,x=>withTopic(x,k,restart));CUR_REL=p.rel;ev("tema",k||"nincs")}
  catch(e){redrawCard(p.id,"[data-foc]");cardMsg(p.id,SAVE_ERR);return}
  redrawCard(p.id,"[data-foc]");
}
function cardMsg(id,t){const li=cardOf(id),m=li&&li.querySelector(".ansmsg");if(m)m.textContent=t}
$("people").addEventListener("change",e=>{
  const s=e.target.closest("[data-foc]");if(!s)return;const id=s.closest("li").dataset.id,p=S.data.people.find(x=>x.id===id);
  if(!p)return;
  if(s.value==="egyeb"){OWN_OPEN.add(p.id);redrawCard(p.id,"[data-own] textarea");return}
  OWN_OPEN.delete(p.id);changeTopic(p,s.value);
});
$("people").addEventListener("submit",async e=>{
  const f=e.target.closest("[data-own]");if(!f)return;e.preventDefault();
  const id=f.closest("li").dataset.id,p=S.data&&S.data.people.find(x=>x.id===id);if(!p)return;
  const err=t=>{const m=f.querySelector(".formerr");m.hidden=!t;m.textContent=t},txt=f.querySelector("textarea").value.replace(/\s+/g," ").trim(),send=f.querySelector("[data-send]").checked,b=f.querySelector("[type=submit]");
  if(txt.length<3){err("Írj le egy rövid mondatot, vagy válassz a listából.");return}
  err("");b.disabled=true;
  try{await changePerson(id,x=>withOwn(x,txt))}catch(x){b.disabled=false;err(SAVE_ERR);return}
  const q=S.data.people.find(x=>x.id===id);OWN_OPEN.delete(id);CUR_REL=p.rel;
  // Veszélyre utaló mondatot akkor sem küldünk el, ha bejelölte.
  if(!inDanger(q)){ev("tema","sajat:"+(topicOf(q)||"nincs"));if(send)ev("sajat_tema",topicOf(q)||"nincs",txt)}
  redrawCard(id,"[data-foc]");
});
$("people").addEventListener("click",async e=>{
  const li=e.target.closest("li[data-id]");if(!li||!S.data)return;const p=S.data.people.find(x=>x.id===li.dataset.id);if(!p)return;
  const b=e.target.closest("[data-ans]");
  if(b){
    const a=b.dataset.ans,id=b.dataset.msg,k=topicOf(p),i=stepOf(p).i,m={step:k&&id===k+"-"+(i+1)};m.last=m.step&&i===NAPI.temak[k].lepesek.length-1;
    const mark=()=>{const c=cardOf(p.id);if(c)c.querySelectorAll("[data-ans]").forEach(x=>x.setAttribute("aria-pressed",x.dataset.ans===a&&x.dataset.msg===id));cardMsg(p.id,answerTxt(m,a))};
    if(m.step)try{await changePerson(p.id,x=>withAnswer(x,a))}catch(x){cardMsg(p.id,SAVE_ERR);return}
    setAnswer(p.id+id,a);mark();CUR_REL=p.rel;ev("napi_valasz",id+":"+a);return;
  }
  if(e.target.closest("[data-ownedit]")){OWN_OPEN.add(p.id);redrawCard(p.id,"[data-own] textarea");return}
  if(e.target.closest("[data-ownx]")){OWN_OPEN.delete(p.id);redrawCard(p.id,"[data-foc]");return}
  if(e.target.closest("[data-again]")){changeTopic(p,topicOf(p),true);return}
  if(e.target.closest("[data-open]")&&getMe()&&typeof Astronomy!=="undefined")openPerson(p);
});
$("newCompare").addEventListener("click",startNew);
$("newFromResult").addEventListener("click",startNew);
$("editMe").addEventListener("click",()=>{LAST=null;openForm("me")});
$("backBtn").addEventListener("click",()=>{if(VIEW==="form"&&(MODE==="edit"||MODE==="me"))goBack();else goHome()});
$("formCancel").addEventListener("click",()=>{if(MODE==="edit"||MODE==="me"){goBack();return}fillPerson(null);DRAFT=null;goHome()});
$("formTry").addEventListener("click",()=>submitForm("try"));
$("dupNew").addEventListener("click",()=>submitForm("twin"));
$("logout").addEventListener("click",async()=>{if(S.fb)await S.auth.signOut();else{lsSet("ck_user",null);signedOut()}clearForm()});
$("retryLoad").addEventListener("click",()=>{if(S.user)signedIn(S.user)});
addEventListener("online",()=>{if(S.user&&S.loadErr)signedIn(S.user)});
$("delAcct").addEventListener("click",async()=>{
  const b=$("delAcct"),m=$("delMsg");
  if(b.dataset.sure!=="1"){b.dataset.sure="1";b.textContent="Igen, minden adatom törlése";m.hidden=false;m.textContent="Ez végleges: a fiókod és a köröd minden adata törlődik.";return}
  try{
    if(S.fb){await inTime(S.db.collection("users").doc(S.user.uid).delete());S.data=emptyData();LAST=null;await S.user.delete()}
    else{lsSet("ck_data",null);lsSet("ck_user",null);signedOut()}
    ev("fiok_torles");m.hidden=true;clearForm();notice("A fiókodat és minden adatodat töröltük.");$("notice").scrollIntoView({block:"center"});
  }catch(e){
    if(e.code==="auth/requires-recent-login"){render();m.textContent="Biztonsági okból lépj ki, lépj be újra, és utána töröld a fiókot. Az adataidat már töröltük.";}
    else m.textContent="Most nem sikerült. Próbáld újra később.";
  }
  b.dataset.sure="";b.textContent="Fiók törlése";
});

/* ---------- Megosztható kártya ---------- */
function drawCard(){
  const W=1080,H=1350,c=document.createElement("canvas");c.width=W;c.height=H;const x=c.getContext("2d");
  const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,"#0f1430");g.addColorStop(1,"#1d2656");x.fillStyle=g;x.fillRect(0,0,W,H);
  let sd=LAST.score*97+LAST.sa.n.length*13;const rnd=()=>(sd=(sd*9301+49297)%233280)/233280;
  for(let i=0;i<220;i++){x.globalAlpha=.25+rnd()*.6;x.fillStyle=rnd()<.15?"#e3b860":"#ffffff";x.beginPath();x.arc(rnd()*W,rnd()*H,.6+rnd()*1.8,0,6.283);x.fill()}
  x.globalAlpha=1;
  const cx=W/2,cy=640,R=300;
  x.strokeStyle="rgba(227,184,96,.55)";x.lineWidth=3;x.beginPath();x.arc(cx,cy,R,0,6.283);x.stroke();
  x.lineWidth=2;x.beginPath();x.arc(cx,cy,R-70,0,6.283);x.stroke();
  x.fillStyle="#e3b860";x.textAlign="center";x.textBaseline="middle";x.font="44px Marcellus, Georgia, serif";
  for(let i=0;i<12;i++){const a=(i*30-90)*Math.PI/180,b=((i*30+15)-90)*Math.PI/180;
    x.beginPath();x.moveTo(cx+(R-70)*Math.cos(a),cy+(R-70)*Math.sin(a));x.lineTo(cx+R*Math.cos(a),cy+R*Math.sin(a));x.stroke();
    const hi=i===SIGNS.indexOf(LAST.sa)||i===SIGNS.indexOf(LAST.sb);
    x.globalAlpha=hi?1:.45;x.fillText(SIGNS[i].g,cx+(R-35)*Math.cos(b),cy+(R-35)*Math.sin(b))}
  x.globalAlpha=1;
  x.font="64px Marcellus, Georgia, serif";x.fillText("Csillagkör",cx,140);
  x.fillStyle="#ece8dc";x.font="600 42px 'Nunito Sans', system-ui, sans-serif";x.fillText(SHARE_T[LAST.rt],cx,230);
  x.fillStyle="#e3b860";x.font="180px Marcellus, Georgia, serif";x.fillText(LAST.score+"%",cx,cy+10);
  x.fillStyle="#a6a9c4";x.font="600 30px 'Nunito Sans', system-ui, sans-serif";x.fillText("ÖSSZHANG",cx,cy+120);
  x.fillStyle="#ece8dc";x.font="60px Marcellus, Georgia, serif";x.fillText(LAST.sa.n+" & "+LAST.sb.n,cx,1035);
  x.fillStyle="#a6a9c4";x.font="600 40px 'Nunito Sans', system-ui, sans-serif";
  x.fillText(LAST.verdict+" · "+ELN[LAST.sa.e]+(LAST.sa.e===LAST.sb.e?"":" és "+ELN[LAST.sb.e].toLowerCase()),cx,1110);
  x.fillStyle="#e3b860";x.font="700 38px 'Nunito Sans', system-ui, sans-serif";
  x.fillText(SITE?"Nézd meg te is: "+SITE:"Nézd meg te is a Csillagkörben",cx,1250);
  return c;
}
async function share(){
  if(!LAST)return;ev("megosztas");
  try{await document.fonts.ready}catch(e){}
  const c=drawCard();
  const blob=await new Promise(r=>c.toBlob(r,"image/png"));
  try{
    const f=new File([blob],"csillagkor.png",{type:"image/png"});
    if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],text:SHARE_T[LAST.rt]+": "+LAST.score+"% a csillagok szerint"+(SITE?" · "+SITE:"")});return}
  }catch(e){if(e&&e.name==="AbortError")return}
  const url=c.toDataURL("image/png");$("ovimg").src=url;$("ovdl").href=url;$("ov").hidden=false;$("ovx").focus();
}

/* ---------- Események ---------- */
$("form").addEventListener("submit",e=>{e.preventDefault();submitForm("")});
$("rel").addEventListener("change",relUI);
// A naptár mindig a mai napig enged választani.
function maxToday(){const n=new Date(),p=x=>String(x).padStart(2,"0");$("d1").max=$("d2").max=n.getFullYear()+"-"+p(n.getMonth()+1)+"-"+p(n.getDate())}
maxToday();["d1","d2"].forEach(i=>$(i).addEventListener("focus",maxToday));
$("shareBtn").addEventListener("click",share);
$("ovx").addEventListener("click",()=>{$("ov").hidden=true});
$("ov").addEventListener("click",e=>{if(e.target.id==="ov")$("ov").hidden=true});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){$("ov").hidden=true;$("auth").hidden=true}});
document.addEventListener("click",e=>{
  if(e.target.closest("[data-fix]")){ev("idopont_kattintas");focusTime();return}
  const g=e.target.closest("[data-go]");
  if(g){ev("premium_kattintas",g.closest("section").id);$("premium").scrollIntoView({behavior:reduced()?"auto":"smooth",block:"start"})}
});
relUI();render();
if("serviceWorker" in navigator&&location.protocol==="https:"&&!/claude|claudeusercontent/.test(location.hostname))navigator.serviceWorker.register("sw.js").catch(()=>{});
