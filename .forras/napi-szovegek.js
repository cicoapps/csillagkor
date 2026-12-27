/* ---------- A napi üzenetek szövegei ----------
   Csak szöveg van itt, bármelyik mondat szabadon átírható.
   A bolygó mondja meg, miről szól a nap: sun = figyelem, elismerés; moon = érzések; mercury = beszélgetés;
   venus = kedvesség, közös idő; mars = tettek, mozgás.
   A visszajelzés a szöveg helyét jegyzi meg (pl. par-moon-2). Ezért új szöveget a lista végére írj, ne közé. */
const NAPI={
 // Főmondat. "o": az ő bolygóját érinti a mai ég, "te": a tiédet. Bármelyik alatti tetthez illenie kell.
 ok:{
  o:{
   sun:["Ma ő van a középpontban.","Ma különösen jólesik neki, ha észreveszik."],
   moon:["Ma könnyebben beszél arról, amit érez.","Ma a szokásosnál érzékenyebb a hangulatokra, a jókra is."],
   mercury:["Ma szívesen beszélget, ha van, aki figyel.","Ma jólesik neki, ha a véleményét kérdezik."],
   venus:["Ma egy kedves mondat sokáig megmarad benne.","Ma jobban hallja a kedves szót."],
   mars:["Ma többet ér egy elintézett ügy, mint egy hosszú beszélgetés.","Ma a tettek közelebb visznek hozzá, mint a szavak."]
  },
  te:{
   sun:["Ma különösen sokat számít, ha te figyelsz rá.","Ma könnyebben észreveszed benne azt, ami jó."],
   moon:["Ma könnyebben ráérzel, mire van szüksége.","Ma jobban észreveszed a finom jeleket."],
   mercury:["Ma könnyebben megtalálod a jó szavakat.","Ma jókor jönnek a jó kérdéseid."],
   venus:["Ma könnyebben megmutatod, hogy fontos neked.","Ma könnyen jön belőled a kedvesség."],
   mars:["Ma könnyebben belevágsz abba, amit halogattál.","Ma van erőd tenni is valamit, nem csak gondolni rá."]
  },
  // Kisgyereknél (4 év alatt) és gyereknél (4–17 év) ezek lépnek az "o" helyére.
  kicsi:{
   sun:["Ma különösen élvezi, ha rá figyelsz."],moon:["Ma közelebb lehet a síráshoz és a nevetéshez is."],mercury:["Ma minden hangra és szóra kíváncsi."],
   venus:["Ma a nyugodt összebújás esik jól neki."],mars:["Ma mozognia kell, sok az energiája."]
  },
  gyerek:{
   sun:["Ma szívesen van a középpontban."],moon:["Ma közelebb lehet a síráshoz és a nevetéshez is."],mercury:["Ma szívesen magyaráz, ha van, aki figyel."],
   venus:["Ma jobban hallja a kedves szót."],mars:["Ma mozognia kell, ülve nehezebb beszélgetni vele."]
  },
  // Amikor a mai ég egyikőtök képletét sem érinti szorosan.
  csend:["Csendes nap van az égen. Ilyenkor a kis dolgok számítanak.","Ma semmi nem sürget titeket. Jó nap egy apróságra."]
 },

 // [mit tegyél ma, mit kérdezz meg]. A kérdés elhagyható.
 tett:{
  par:{
   sun:[["Mondj neki egy dolgot, amit mostanában jól csinált. Ne általánosat, hanem egy napot vagy egy helyzetet.","Mire vagy mostanában büszke, amit talán észre sem vettem?"],
    ["Ma ő választ filmet, ételt, útvonalat. Te csak annyit mondj: benne vagyok.","Mi az, amit régóta szeretnél, de mindig elmarad?"],
    ["Dicsérd meg valaki más előtt, úgy, hogy ő is hallja.","Mikor érezted utoljára, hogy igazán melletted állok?"]],
   moon:[["Tegyétek le a telefont húsz percre, és hagyd, hogy ő beszéljen többet.","Mikor örültél idén a legjobban annak, hogy ott vagyok?"],
    ["Ha mesél valamiről, ne adj tanácsot. Csak annyit kérdezz: és az milyen volt?","Mi volt ma a legnehezebb, és mi a legjobb?"],
    ["Öleld meg ma egy kicsit hosszabban, mint szoktad.","Mitől érzed magad mellettem biztonságban?"]],
   mercury:[["Írj neki napközben egy üzenetet, ami nem teendőről szól.","Min gondolkodtál ma, amit még nem mondtál el?"],
    ["Kérd ki a véleményét valamiről, amiben te bizonytalan vagy, és tényleg vedd figyelembe.","Te mit tennél a helyemben?"],
    ["Mielőtt válaszolsz neki, mondd vissza egy mondatban, hogyan értetted.","Van valami, amit mostanában félreértettem?"]],
   venus:[["Írj neki három mondatot papírra, és hagyd ott, ahol meg fogja találni.","Mit mondtam neked valaha, amire szívesen emlékszel?"],
    ["Készítsd el neki azt az italt vagy ételt, amit szeret, kérés nélkül.","Mi az az apróság, ami mindig jólesik neked?"],
    ["Beszéljetek meg egy estét, amikor csak ketten vagytok, és írjátok be a naptárba.","Ha kapnánk egy szabad estét, mire költenéd?"]],
   mars:[["Végy le a válláról egy dolgot, amit ma ő csinálna. Csak akkor szólj róla, amikor már kész.","Mi az, amit ma a legszívesebben kihagynál?"],
    ["Menjetek egyet ketten, akár csak a sarokig és vissza.","Hova mennél el velem most azonnal?"],
    ["Fejezz be egy dolgot otthon, amit régen megígértél.","Melyik házimunkát adnád át a legszívesebben?"]]
  },
  kicsi:{
   sun:[["Tíz percig csak nézd, mit csinál, és mondd ki hangosan, amit látsz."],["Tapsolj meg vele együtt egy olyan apróságot, amit ma egyedül csinált."]],
   moon:[["Ha sír, először csak vedd közel, és beszélj halkan. A megoldás ráér."],["Lassítsátok le az esti rutint öt perccel."]],
   mercury:[["Olvassatok el egy mesét kétszer egymás után, ugyanúgy."],["Nevezd meg neki séta közben, amit láttok."]],
   venus:[["Énekelj neki valamit, amit te is gyerekként hallottál."],["Bújjatok össze tíz percre, telefon nélkül."]],
   mars:[["Menjetek ki ma akkor is, ha csak negyedóra jut rá."],["Építsetek akadálypályát párnákból, és hagyd, hogy ő menjen elöl."]]
  },
  gyerek:{
   sun:[["Adj neki egy igazi feladatot az estéből, például ő felel a zenéért vagy a terítésért.","Mit próbálnál ki, amit eddig még nem lehetett?"],
    ["Azt dicsérd, amit csinált, ne azt, amilyen: „láttam, hogy háromszor is újrakezdted”.","Mire vagy mostanában büszke, amit én talán észre sem vettem?"],
    ["Ma ő döntsön egy olyan dologban, amiben általában te szoktál.","Ha egy napig te lennél a szülő, mit csinálnál másképp?"]],
   moon:[["Ha duzzog, nem kell megoldanod. Elég, ha mellé ülsz, és megvárod, amíg ő szólal meg.","Szeretnéd, hogy segítsek, vagy csak hallgassalak meg?"],
    ["Mesélj el neki egy helyzetet, amikor annyi idős voltál, mint ő, és elszomorodtál.","Volt ma olyan, ami rosszul esett?"],
    ["Lefekvés előtt maradj nála öt perccel tovább.","Mi volt ma a legjobb pillanatod?"]],
   mercury:[["Kérdezz rá a kedvenc játékára, és hallgasd tíz percig. Ne javítsd ki.","Mi benne a legnehezebb?"],
    ["Kérd meg, hogy tanítson meg neked valamit, amit ő jobban tud.","Hogyan jöttél rá, hogyan kell ezt csinálni?"],
    ["A „milyen volt a napod?” helyett ma kérdezz valami konkrétat.","Kivel nevettél ma a legnagyobbat?"]],
   venus:[["Csináljatok együtt valamit tizenöt percig, és hagyd, hogy ő legyen a főnök.","Mit csináljunk legközelebb is így?"],
    ["Rejts el neki egy rövid, kedves cetlit a táskájában vagy a párnája alatt.","Mit szeretsz a legjobban abban, ahogy együtt vagyunk?"],
    ["Főzzetek vagy süssetek ma valamit közösen, akkor is, ha rendetlenség lesz.","Melyik étel legyen a mi különlegességünk?"]],
   mars:[["Menjetek ki fél órára, és csak séta közben kérdezz.","Mi volt a legviccesebb az elmúlt napokban?"],
    ["Hívd ki egy gyors versenyre, amiben jó esélye van nyerni.","Miben szeretnél erősebb vagy gyorsabb lenni?"],
    ["Javítsatok meg vagy rakjatok össze együtt valamit otthon.","Mit építenél, ha bármit lehetne?"]]
  },
  szulo:{
   sun:[["Köszönj meg neki egy konkrét dolgot, amit gyerekként természetesnek vettél.","Mire vagy a legbüszkébb abból, amit felépítettél?"],
    ["Meséld el neki, mit tanultál tőle, amit ma is használsz.","Te kitől tanultad a legtöbbet?"],
    ["Hívd fel, és ezúttal ne magadról mesélj, hanem róla kérdezz.","Mi az, amit mostanában szívesen csinálsz?"]],
   moon:[["Küldj neki egy régi közös képet, és írd mellé, mi jut eszedbe róla.","Mi történt azon a napon, amikor ez a kép készült?"],
    ["Ha panaszkodik, ma ne javasolj semmit. Csak annyit mondj: ez tényleg nehéz lehet.","Mi segít neked ilyenkor?"],
    ["Mondd el neki, hogy gondoltál rá, és azt is, miről jutott eszedbe.","Mi volt neked a legnehezebb, amikor kicsi voltam?"]],
   mercury:[["Kérj tőle egy receptet vagy egy tanácsot, amit tényleg használni fogsz.","Te hogyan oldottad meg ezt, amikor annyi idős voltál, mint én?"],
    ["Hívd fel ma, akár csak két percre, különösebb ok nélkül.","Mi újság nálad, amit még nem meséltél?"],
    ["Kérdezz rá egy családi történetre, amit csak félig ismersz, és írd le magadnak.","Hogyan ismerkedtek meg a nagyszüleim?"]],
   venus:[["Beszéljetek meg egy napot, amikor találkoztok. Írd be a naptárba, amíg vonalban van.","Mit csinálnál szívesen velem, csak mi ketten?"],
    ["Vigyél vagy küldj neki egy apróságot, amit szeret, alkalom nélkül.","Minek örültél utoljára igazán?"],
    ["Hallgassatok meg együtt egy dalt az ő fiatalságából, akár telefonon át.","Hol hallottad ezt először?"]],
   mars:[["Intézz el helyette egy apróságot: egy időpontot, egy telefonbeállítást vagy egy bevásárlást.","Mi az az apróság otthon, ami régóta bosszant?"],
    ["Menjetek együtt egy kört, vagy ha messze van, sétálj te is, amíg beszéltek.","Merre szoktál mostanában sétálni?"],
    ["Fejezz be valamit, amit megígértél neki, és szólj, hogy kész.","Miben jönne jól egy kis segítség a héten?"]]
  },
  kozel:{
   sun:[["Írd meg neki, miben számíthatsz rá mindig. Egy konkrét példával.","Mire vagy mostanában büszke?"],
    ["Kérdezz rá arra, ami neki most fontos, és ma ne tereld magadra a szót.","Hogy áll az, amin mostanában dolgozol?"],
    ["Mondd el neki, mit csodálsz benne. Elég egyetlen mondat.","Miben változtál szerinted az utóbbi években?"]],
   moon:[["Kérdezd meg, hogy van, és ha azt mondja, jól, kérdezd meg még egyszer.","És igazából hogy vagy?"],
    ["Idézz fel egy közös emléket, amin mindketten nevettetek.","Te mire emlékszel abból a napból?"],
    ["Ha elmond valami nehezet, ne vigasztald rögtön. Köszönd meg, hogy elmondta.","Miben tudnék most melletted lenni?"]],
   mercury:[["Küldj neki egy cikket, dalt vagy képet, amiről ő jutott eszedbe, és írd meg, miért.","Mi az, amit mostanában láttál vagy hallottál, és megmutatnád?"],
    ["Üzenet helyett ma küldj hangüzenetet, vagy hívd fel.","Mi történt veled, amióta utoljára beszéltünk?"],
    ["Kérj tőle tanácsot valamiben, amihez ért.","Te hogyan kezdenél neki?"]],
   venus:[["Javasolj egy konkrét napot és helyet, ahol találkoztok. Ne azt írd, hogy majd valamikor.","Mit szeretnél velem megint megcsinálni?"],
    ["Köszönj meg neki valamit, ami régen történt, de azóta is emlékszel rá.","Kinek köszönnél meg valamit szívesen?"],
    ["Lepd meg egy aprósággal, amit csak ti ketten értetek.","Melyik közös történetünket meséled a legtöbbször?"]],
   mars:[["Ajánlj fel neki egy óra segítséget egy konkrét dologban.","Mi az, amit régóta halogatsz?"],
    ["Hívd el mozogni: egy séta vagy egy bringázás is elég.","Mit próbálnál ki velem, amit még sosem csináltunk?"],
    ["Ha tartozol neki valamivel, egy könyvvel vagy egy válasszal, ma rendezd.","Van valami, amit elfelejtettem?"]]
  },
  munka:{
   sun:[["Mondd el neki, mi volt hasznos abból, amit mostanában csinált. Legyen konkrét.","Melyik részére vagy a legbüszkébb?"],
    ["Említsd meg mások előtt, miben segített neked.","Mi az, amiben szívesen kipróbálnád magad?"],
    ["Hagyd, hogy ma ő mondja el először, mit gondol.","Te hogyan csinálnád?"]],
   moon:[["Mielőtt a tárgyra térsz, kérdezd meg, hogy van, és várd meg a választ.","Milyen heted van?"],
    ["Ha feszültnek látod, ajánlj neki egy kávét, ne tanácsot.","Mi könnyítené meg most a napodat?"],
    ["Vedd észre, ha sok van rajta, és mondd ki, hogy látod.","Mi az, ami most a legtöbb energiádat viszi?"]],
   mercury:[["Egy hosszú üzenet helyett ma beszéljétek meg élőben, öt percben.","Mi az, amit eddig nem írtam le elég világosan?"],
    ["Kérd ki a véleményét valamiben, mielőtt eldöntöd.","Mit látsz ebben, amit én nem?"],
    ["Foglald össze egy mondatban, miben maradtatok, és kérdezd meg, ő is így érti-e.","Te is így emlékszel, vagy kimaradt valami?"]],
   venus:[["Köszönj meg neki egy apróságot, amit mások talán észre sem vettek.","Kinek szoktál te szívesen segíteni?"],
    ["Hívd meg egy kávéra vagy egy rövid beszélgetésre, amely nem feladatokról szól.","Mivel töltöd a legszívesebben a szabadidődet?"],
    ["Vigyél magaddal egy kis finomságot, és kínáld meg vele.","Mi az, amitől jobban indul a napod?"]],
   mars:[["Fejezz be ma valamit, amire ő vár, és szólj neki, hogy kész.","Mire van még szükséged tőlem?"],
    ["Végy át tőle egy apró feladatot, ha látod, hogy torlódik nála.","Mi az, ami a leginkább feltart?"],
    ["Oldjatok meg együtt egy régóta húzódó apróságot. Szánjatok rá tizenöt percet.","Melyikkel kezdjük?"]]
  }
 },

 // Pihenőnap: feszült az ég, ezért ma nincs tennivaló. [főmondat, biztatás]
 piheno:{
  o:{
   sun:["Ma lehet, hogy több térre van szüksége.","Ha ma rövidebben válaszol, nem kell rögtön az okát keresned. Holnap is ráértek."],
   moon:["Ma közelebb lehet hozzá a rosszkedv.","Nem kell megoldanod. Elég, ha ott vagy, és megvárod, amíg ő szólal meg."],
   mercury:["Ma könnyű félreérteni egymást.","Ha furcsán hangzik valami, amit mond vagy ír, ne válaszolj rá rögtön. Várj vele estig."]
  },
  te:{
   sun:["Ma hamarabb elfáradhatsz, mint máskor.","Nem kell többet adnod, mint amennyi ma van benned. Elég, ha jelen vagy."],
   moon:["Ma te lehetsz az érzékenyebb kettőtök közül.","Ne akarj ma mindent megbeszélni. Ami most nagynak tűnik, holnap is ráér."],
   mercury:["Ma könnyebben kicsúszik egy elhamarkodott mondat.","Ha valami nagyon kikívánkozik, írd le magadnak, és nézd meg újra holnap."]
  },
  kicsi:["Ma mindketten nyűgösebbek lehettek.","Ma nem kell programot kitalálnod. Elég, ha közel vagytok egymáshoz."]
 },

 /* „Mi foglalkoztat most vele kapcsolatban?” A kulcsot (turelem, ido stb.) ne írd át, mert azt mentjük el.
    kinek: melyik kapcsolatnál választható. piheno: ezt írjuk pihenőnapon. lepesek: [cím, mit tegyél ma, mit kérdezz meg].
    szavak: ha valaki a saját szavaival írja le, ezekről ismerjük fel a témát. Szókezdetek ékezet nélkül; a $ végű csak egész szóként számít. */
 temak:{
  turelem:{n:"Több türelem",szavak:["turel","ideges","felidegesit","kiabal","ordit","duhos","duhit","lassu","siet","surget","idegesit","felkap","hiszti","kiakaszt"],kinek:["par","gyerek","szulo","kozel","munka"],
   piheno:["Ma ne akarj javítani semmit. Elég, ha nem sietsz.","Ma nincs feladat. Ha elfogy a türelmed, menj ki egy percre, és kezdd újra."],
   lepesek:[["Vedd észre, mikor fogy el","Figyeld meg, melyik helyzetben leszel türelmetlen vele. Ma még ne változtass semmin.","Mikor érzed úgy, hogy sürgetlek?"],
    ["Adj neki három másodpercet","Mielőtt válaszolsz neki, számolj el magadban háromig.","Befejezted, vagy mondanál még valamit?"],
    ["Hagyd a saját tempójában","Válassz egy dolgot, amit lassabban csinál, mint te, és ma ne szólj bele.","Hogyan szereted ezt csinálni?"],
    ["Kérj, ne sürgess","Ha ma kell tőle valami, a „siess” helyett mondj egy időpontot.","Mennyi idő kell hozzá?"],
    ["Engedj el egy apróságot","Válassz egy apróságot, ami zavar, és ma hagyd szó nélkül.","Van valami, amit én csinálok, és téged zavar?"],
    ["Vedd észre, mi lett könnyebb","Mondj neki egy helyzetet az elmúlt napokból, amikor jó volt együtt, sietség nélkül.","Te mit vettél észre rajtam mostanában?"]]},
  ido:{n:"Több közös idő",szavak:["keves ido","nincs ido","nincs ra ido","kozos ido","kozos program","egyutt lenni","dolgozik","sokat dolgoz","telefonoz","telefonjat","telefonja$","ritkan talalk","keveset talalk","elfoglalt","nem er ra"],kinek:["par","gyerek","szulo","kozel"],
   piheno:["Ma nem kell program. Elég egy rövid jelzés, hogy gondolsz rá.","Ma az is elég, ha egy helyiségben vagytok, vagy küldesz neki egy szívet."],
   lepesek:[["Találj tíz percet","Adj neki ma tíz olyan percet, amikor nincs a kezedben telefon. Ha távol van, hívd fel.","Mi volt ma a legjobb a napodban?"],
    ["Kapcsolódj be abba, ami az övé","Csatlakozz ahhoz, amit amúgy is csinál, vagy kérdezz róla.","Mi köti le mostanában a figyelmedet?"],
    ["Legyen egy visszatérő pont","Válasszatok egy heti időpontot, ami csak a tiétek. Húsz perc is elég.","Melyik nap lenne neked a legjobb?"],
    ["Próbáljatok ki valami újat","Válasszatok közösen valamit, amit együtt még sosem csináltatok. Lehet egy étel vagy egy útvonal is.","Mit próbálnál ki velem?"],
    ["Idézzetek fel egy jó napot","Keress elő egy közös képet, és mutasd meg neki.","Mi volt azon a napon a legjobb?"],
    ["Tegyétek be a naptárba","Írjátok be a következő közös programot, nappal és órával.","Minek örülnél a legjobban?"]]},
  beszelgetes:{n:"Egy nehéz beszélgetés",szavak:["megbeszel","elmondani","elmondjam","szoba hoz","beszelni vele","beszelnem","bevall","nem merem","hogyan mondjam","kimondani","nem hallgat","nem figyel ram"],kinek:["par","gyerek","szulo","kozel","munka"],
   piheno:["Ma ne kezdj bele. Ha nagyon feszít, írd le magadnak, és hagyd holnapra.","Ma nem kell semmit eldöntened. Attól, hogy vársz vele, még nem adtad fel."],
   lepesek:[["Tisztázd magadban","Írd le magadnak egy mondatban, minek kellene másképp lennie. Neki ma még nem kell szólnod.",""],
    ["Kérj tőle jó időpontot","Ne este tízkor és ne indulás előtt hozd szóba. Előbb csak időpontot kérj.","Szeretnék veled beszélni valamiről. Mikor lenne jó neked?"],
    ["Kezdd magaddal","Készítsd elő az első mondatodat úgy, hogy rólad szóljon: „nekem nehéz, amikor…”.",""],
    ["Előbb hallgasd meg","Ha neki is jó, ma beszéljetek. Az első öt percben csak hallgasd, és ne védekezz.","Te hogyan látod ezt?"],
    ["Egyezzetek meg egy apróságban","Válasszatok egyetlen dolgot, amit egy hétig kipróbáltok.","Mi lenne az első lépés, ami neked is belefér?"],
    ["Köszönd meg neki","Mondd el, hogy jólesett, hogy beszélt veled, akkor is, ha nem oldódott meg minden.","Maradt még benned valami?"]]},
  kibekules:{n:"Kibékülés vita után",szavak:["veszek","osszevesz","vita","vitaz","vitat","bekul","kibekul","megbant","megsert","haragsz","harag","bocsanat","megbocsat","duzzog","nem szol hozzam","nem beszelunk"],kinek:["par","gyerek","szulo","kozel","munka"],
   piheno:["Ma ne térj vissza a vitára. Egy nap csend is segíthet lehiggadni.","Ma elég, ha nem mélyül tovább. A többi ráér."],
   lepesek:[["Várd meg, amíg lehiggadsz","Ma ne az igazadat keresd. Írd le magadnak, mi fájt a legjobban, és mit szeretnél helyette.",""],
    ["Nézd meg az ő szemével","Írd le egy mondatban, ő mit érezhetett közben. Nem kell egyetértened vele.",""],
    ["Tedd meg az első lépést","Küldj neki egy rövid, kedves jelzést, amiben nincs szó a vitáról.","Beszélünk róla, ha már mindketten nyugodtabbak vagyunk?"],
    ["Kérj bocsánatot a te részedért","Mondd ki azt az egy dolgot, amit te csinálnál másképp. Ne tedd hozzá, hogy „de te is”.","Mi esett neked a legrosszabbul?"],
    ["Beszéljétek meg a következőt","Találjatok ki egy jelet vagy egy szót, amivel bármelyikőtök szünetet kérhet.","Mi segítene, hogy legközelebb ne fajuljon el?"],
    ["Zárjátok le valami jóval","Csináljatok együtt valami egyszerűt, ami mindkettőtöknek jólesik, és ma ne hozd elő a vitát.","Van még valami, amit nem mondtál el?"]]},
  tavolsag:{n:"Eltávolodtunk egymástól",szavak:["eltavolod","tavol","elhideg","hideg","kozony","kozelebb","elmarad","kihul","mar nem olyan","nem keres","nem hiv","ritkan beszel","elmulik","idegen","megszakad"],kinek:["par","gyerek","szulo","kozel"],
   piheno:["Ma ne mérd, ki keresi többet a másikat. Holnap folytatjátok.","Ma nem kell közelebb lépned. Elég, ha nem lépsz hátrébb."],
   lepesek:[["Emlékezz, mi kötött össze","Írj le három dolgot, amit szerettél abban, ahogy régen együtt voltatok.",""],
    ["Küldj egy apró jelet","Írj vagy mondj neki egy mondatot arról, miről jutott ma eszedbe. Ne várj rá választ.","Te emlékszel még erre?"],
    ["Kérdezz a mostani életéről","Ma úgy kérdezd, mintha most ismernéd meg. Tedd félre, amit biztosra veszel róla.","Mi változott nálad mostanában, amiről nem tudok?"],
    ["Mondd ki, hogy hiányzik","Mondd el neki egyszerűen, szemrehányás nélkül, hogy hiányzik a közelsége.","Neked hiányzik valami abból, ahogy régen volt?"],
    ["Hozzatok vissza egy régi szokást","Válassz egy apróságot, amit régen együtt csináltatok, és hívd meg rá.","Melyik közös szokásunkat hoznád vissza?"],
    ["Találjatok új ritmust","Beszéljétek meg, milyen gyakran esne jól keresni egymást. Legyen kevés, de tartható.","Neked mi lenne a jó?"]]},
  bizalom:{n:"A bizalom építése",szavak:["bizalom","bizalm","megbiz","bizni","nem bizom","bizz","hazud","hazug","atver","becsap","megcsal","felteken","titkol","gyanak","megcsalt"],kinek:["par","gyerek","szulo","kozel","munka"],
   piheno:["Ma ne keress bizonyítékot semmire. A bizalom lassan nő.","Ma elég, ha betartod, amit megígértél. Többet nem kell tenned."],
   lepesek:[["Nevezd meg, mi hiányzik","Írd le egy mondatban, miben szeretnél jobban bízni benne. Legyen konkrét, ne általános.",""],
    ["Kezdd egy kis ígérettel","Ígérj meg neki valami aprót, és még ma tartsd be.","Miben számíthatnál rám jobban?"],
    ["Mondj el valamit magadról","Ossz meg vele egy olyan gondolatot, amit általában magadban tartasz.","Van valami, amit nehéz nekem elmondanod?"],
    ["Kérdezz, ne feltételezz","Ha ma valami furcsa, kérdezz rá nyugodtan, mielőtt magadban eldöntöd, mi történt.","Elmeséled, hogy történt?"],
    ["Beszéljétek meg, mi segít","Mondj egy dolgot, amitől biztonságban érzed magad, és kérdezd meg, neki mi az.","Mitől érzed, hogy bízom benned?"],
    ["Vedd észre, ami már működik","Mondj neki egy helyzetet az elmúlt napokból, amikor számíthattál rá.","Te mikor érezted, hogy számíthatsz rám?"]]},
  hatar:{n:"Határok meghúzása",szavak:["hatar","nemet mond","beleszol","iranyit","kihasznal","tul sokat ker","raszak","ramtelepsz","ram telepsz","nem hagy beken","kritizal","elvar","kontroll","turhetetlen","uralkod","parancsol"],kinek:["par","gyerek","szulo","kozel","munka"],
   piheno:["Ma nem kell megvédened semmit. Ha kérnek valamit, mondhatod, hogy holnap válaszolsz.","Ma elég, ha észreveszed, mi fáraszt. Lépni ráérsz később."],
   lepesek:[["Vedd észre, hol sok","Figyeld meg, mikor mondasz igent úgy, hogy közben nemet szeretnél. Ma még csak vedd észre.",""],
    ["Fogalmazd meg egy mondatban","Írd le, mit szeretnél másképp, így kezdve: „nekem az lenne jó, ha…”.",""],
    ["Kérj időt","Ha ma kér valamit, ne válaszolj azonnal. Mondd azt, hogy átgondolod, és mikor szólsz.","Meddig kell tudnod?"],
    ["Mondj egy kis nemet","Válassz egy apró kérést, amire most nem jut erőd, és mondj rá kedvesen, röviden nemet. Nem kell magyarázkodnod.",""],
    ["Mondd ki, mi fontos neked","Mondd el neki nyugodtan azt a mondatot, amit a második lépésben leírtál.","Neked mi az, amiben több teret szeretnél?"],
    ["Tarts ki kedvesen","Ha visszacsúszik a régi szokás, mondd el még egyszer ugyanazt, ugyanolyan nyugodtan.","Miben egyezzünk meg, hogy mindkettőnknek jó legyen?"]]},
  tamasz:{n:"Nehéz időszaka van",szavak:["beteg","gyasz","meghalt","elvesztett","szomoru","depress","szorong","stressz","kimerul","nehez idosz","munkanelkul","elvesztette","kirug","korhaz","segitsek","segiteni","tamogat","vigasztal","maga alatt","rossz passz","kieg","banatos","faradt"],kinek:["par","gyerek","szulo","kozel","munka"],
   piheno:["Ma nem kell felvidítanod. Elég, ha tudja, hogy ott vagy.","Ma te is pihenj. Akkor tudsz támasz lenni, ha neked is marad erőd."],
   lepesek:[["Csak legyél ott","Jelezd neki, hogy gondolsz rá, és nem kell válaszolnia.",""],
    ["Kérdezd meg, mi esne jól","Ne találd ki helyette. Kérdezd meg, és fogadd el, ha azt mondja, semmi.","Most inkább meghallgassalak, segítsek, vagy hagyjalak pihenni?"],
    ["Végy le róla egy terhet","Ajánlj fel egy konkrét, apró segítséget. A „szólj, ha kell valami” helyett mondd meg, mit és mikor tudsz megtenni.","Jó lenne, ha ezt ma megcsinálnám helyetted?"],
    ["Hallgasd meg tanács nélkül","Ha beszélni szeretne róla, ma ne javasolj megoldást. Ismételd vissza, amit hallottál.","Mi a legnehezebb benne?"],
    ["Hozz egy kis könnyebbséget","Csináljatok vagy küldj neki valamit, aminek semmi köze a gondhoz.","Mitől lenne ma egy kicsit könnyebb a napod?"],
    ["Ne tűnj el később sem","Írd be a naptáradba, hogy egy hét múlva is rákérdezel. Ha hosszabb ideje nincs jól, segíts neki szakembert keresni.","Van most valaki, akivel erről beszélni tudsz?"]]}
 },

 /* Saját szavakkal leírt gond. A veszely szavainál nem adunk feladatot, hanem segítő számokat mutatunk. */
 sajat:{
  n:"Egyéb, leírom",
  talalt:"Ehhez ez a témánk áll a legközelebb: ",
  nincs:"Ehhez még nincs kész témánk, ezért most a napi üzenet jön. Ha a listából valamelyik mégis illik rá, választhatod azt.",
  veszely:["bantalmaz","megutott","megutni","megut$","megver","megvert","ver$","vernek$","veri$","megpofoz","eroszak","fojtogat","molesztal","zaklat","fenyeget","felek tole","rettegek","megol","ongyilk","meghalni","nem akar elni","nem akarok elni","vagdos","vagdal","kart tesz magaban","kart tenni"],
  segitseg:["Amit írtál, az komolyabb annál, mint amiben egy app segíteni tud. Nem kell egyedül megoldanod.","Közvetlen veszélyben: 112. Ha bántanak: 116-006, ingyenes, éjjel-nappal. Ha nagyon nehéz lelkileg: 116-123, 24 év alatt 116-111, mindkettő ingyenes."]
 },

 // Gombok és a rájuk adott válasz.
 gomb:{igen:"Megtettem",jo:"Jólesett",nem:"Ma nem",masik:"Nem ránk illik"},
 valasz:{igen:"Szuper. Holnap új üzenet vár.",jo:"Örülünk. Holnap új üzenet vár.",nem:"Rendben, holnap jön egy másik.",masik:"Köszönjük, ebből tanulunk."},
 valaszLepes:{igen:"Szuper. Holnap jöhet a következő lépés.",nem:"Rendben, ez a lépés megvár.",masik:"Rendben, ezt kihagyjuk. Holnap jön a következő."},
 valaszVege:"Szuper, a végére értél a lépéseknek."
};
