/* ---------- Csak a próbaváltozatban: kitalált kör és naplépegető. Az élő oldalba nem kerül be. ---------- */
if(!lsGet("ck_proba")){
  const bp=["Budapest",47.4979,19.0402,"Europe/Budapest"];
  lsSet("ck_proba",1);lsSet("ck_user",{email:"proba@pelda.hu"});
  lsSet("ck_data",{me:"1988-05-14",meT:"08:20",meC:bp,consentAt:"",people:[
    {id:"proba1",rel:"par",relx:"",nick:"Dani",d:"1986-09-03",t:"14:40",c:bp},
    {id:"proba2",rel:"szulo",relx:"",nick:"Anya",d:"1959-02-21",t:"",c:null}]});
}
$("previewNote").insertAdjacentHTML("afterend",'<div class="card" id="proba"><b>Próbaváltozat, kitalált emberekkel</b><p class="small">Lapozz a napok között, így nem kell holnapig várnod. A saját adataiddal is kipróbálhatod, azok csak ebben a böngészőben maradnak.</p><div class="ovbtns" style="margin-top:14px"><button type="button" class="btn ghost" style="font-size:.9rem;padding:12px 4px" data-nap="-1">‹ Előző nap</button><button type="button" class="btn ghost" style="font-size:.9rem;padding:12px 4px" data-nap="1">Következő nap ›</button></div></div>');
$("proba").addEventListener("click",e=>{const b=e.target.closest("[data-nap]");if(b){NAP_ELTOLAS+=+b.dataset.nap;render()}});
