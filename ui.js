const $=i=>document.getElementById(i),rp=n=>(n<0?"-":"")+"Rp"+Math.abs(n).toLocaleString("id-ID");
let S={tx:{},kat:[],anggaran:{}},aman=true,edit=null,saring="Semua",setahun=false,buka=false;
try{S=Object.assign(S,JSON.parse(localStorage.getItem("bukukas")))}catch(e){aman=false}
const simpan=()=>{try{localStorage.setItem("bukukas",JSON.stringify(S))}catch(e){aman=false}};
const hari=()=>{const d=new Date();return new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10)};
let bulan=hari().slice(0,7),thPilih=+bulan.slice(0,4);
const NB=["Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"];
function h(tag,attr,...anak){const e=Object.assign(document.createElement(tag),attr);e.append(...anak.flat().filter(x=>x!=null&&x!==false));return e}
const btn=(t,f,c)=>h("button",{type:"button",className:c||"",onclick:f},t);
const pohon=()=>{const p=JSON.parse(JSON.stringify(awal));S.kat.forEach(([j,k,s])=>{p[j][k]=p[j][k]||[];if(!p[j][k].includes(s))p[j][k].push(s)});return p};
const semua=()=>Object.entries(S.tx).filter(([,t])=>!t.hapus).sort((a,b)=>b[1].tgl.localeCompare(a[1].tgl)||b[1].u-a[1].u);
const jml=(a,j)=>a.reduce((s,[,t])=>s+(t.jenis===j?t.jumlah:0),0);
const diBulan=()=>semua().filter(([,t])=>t.tgl.startsWith(bulan));
const pergi=x=>{location.hash=x};
function pilihBulan(){
const nama=NB[+bulan.slice(5)-1]+" "+bulan.slice(0,4);
const kepala=btn(nama+" ▾",()=>{buka=!buka;thPilih=+bulan.slice(0,4);gambar()});
if(!buka)return kepala;
const set=v=>{bulan=v;buka=false;gambar()};
return h("div",{className:"card"},kepala,h("div",{className:"row"},btn("‹",()=>{thPilih--;gambar()}),h("b",{},thPilih),btn("›",()=>{thPilih++;gambar()})),
h("div",{className:"grid"},NB.map((n,i)=>{const v=thPilih+"-"+String(i+1).padStart(2,"0");return btn(n.slice(0,3),()=>set(v),v===bulan?"on":"")})),btn("Bulan ini",()=>set(hari().slice(0,7))))}
function baris([id,t]){
const r=h("button",{type:"button",className:"card row",onclick:()=>{edit=id;pergi("catat")}},h("div",{},h("div",{},t.ket||t.sub),h("small",{},t.kat+" · "+t.tgl)),h("b",{className:t.jenis==="in"?"in":""},(t.jenis==="in"?"+ ":t.jenis==="out"?"- ":"")+rp(t.jumlah)));r.style.textAlign="left";return r}
const daftar=a=>a.length?a.map(baris):h("small",{},"Belum ada transaksi.");
const info=(a,b)=>h("div",{className:"card row"},h("span",{},a),h("b",{},b));
const garis=(v,maks)=>{const d=h("div",{className:"bar"});d.style.width=(maks?Math.min(v/maks,1)*100:0)+"%";return d};
function kategori(){const k={};diBulan().filter(([,t])=>t.jenis==="out").forEach(([,t])=>k[t.kat]=(k[t.kat]||0)+t.jumlah);return Object.entries(k).sort((a,b)=>b[1]-a[1])}
const hal={
home(){const a=semua(),b=diBulan();return[h("h1",{},"Buku Kas"),!aman&&h("small",{},"Penyimpanan tidak tersedia, data tidak akan tersimpan."),pilihBulan(),
h("button",{className:"hero",onclick:()=>pergi("laporan")},"Total saldo",h("b",{},rp(jml(a,"in")-jml(a,"out"))),"Masuk "+rp(jml(b,"in"))+" · Keluar "+rp(jml(b,"out"))),
h("div",{className:"grid"},[["💸","Keluar",()=>catat("out")],["💰","Masuk",()=>catat("in")],["🚢","Usaha",()=>pergi("usaha")],["🎯","Anggaran",()=>pergi("anggaran")]].map(([i,n,f])=>h("button",{className:"tile",onclick:f},h("span",{},i),n))),
h("div",{className:"row"},h("b",{},"Transaksi terakhir"),btn("Lihat semua",()=>pergi("riwayat"))),daftar(b.slice(0,4))]},
catat(){const t=edit?S.tx[edit]:{jenis:mode,tgl:hari(),buku:"Pribadi"},p=pohon();
const sel=(a,v)=>{const s=h("select",{},a.map(x=>new Option(x)));if(v)s.value=v;return s};
const jenis=h("select",{},[["out","Pengeluaran"],["in","Pemasukan"],["pindah","Transfer / tabungan / bayar utang"]].map(([v,n])=>new Option(n,v)));jenis.value=t.jenis;
const kat=sel([]),sub=sel([]),buku=sel(["Pribadi","Usaha Ekspor"],t.buku),sifat=sel(["Kebutuhan","Keinginan","Kewajiban"]);
const isiSub=()=>{sub.replaceChildren(...p[jenis.value][kat.value].map(x=>new Option(x)));buku.value=/ekspor/i.test(kat.value)?"Usaha Ekspor":"Pribadi";sifat.value=/Jajan|Lifestyle/.test(kat.value)?"Keinginan":/Cicilan|Pajak/.test(kat.value)?"Kewajiban":"Kebutuhan"};
const isiKat=()=>{kat.replaceChildren(...Object.keys(p[jenis.value]).map(x=>new Option(x)));isiSub()};
jenis.onchange=isiKat;kat.onchange=isiSub;isiKat();
if(t.kat){kat.value=t.kat;isiSub();sub.value=t.sub;buku.value=t.buku;sifat.value=t.sifat||"Kebutuhan"}
const jumlah=h("input",{type:"number",inputMode:"numeric",min:1,required:true,placeholder:"Jumlah (Rp)",value:t.jumlah||""}),tgl=h("input",{type:"date",required:true,value:t.tgl}),toko=h("input",{placeholder:"Beli di / sumber",value:t.toko||""}),ket=h("input",{placeholder:"Keterangan",value:t.ket||""});
const ikon=[["☕","Ngopi","Jajan dan makan luar","Ngopi"],["🛒","Online","Lainnya","Tak terduga"],["🍚","Beras","Dapur","Beras"],["⛽","Bensin","Transportasi","Bensin"]].map(([i,n,k,s])=>{const g=h("span",{},i);return h("button",{type:"button",className:"tile",onclick:()=>{jenis.value="out";isiKat();kat.value=k;isiSub();sub.value=s;if(n==="Online")toko.value="Online shop";g.className="";void g.offsetWidth;g.className="anim";jumlah.focus()}},g,n)});
const f=h("form",{className:"card",onsubmit:e=>{e.preventDefault();S.tx[edit||Date.now().toString(36)+Math.random().toString(36).slice(2)]={u:Date.now(),jenis:jenis.value,kat:kat.value,sub:sub.value,buku:buku.value,sifat:jenis.value==="out"?sifat.value:"",jumlah:+jumlah.value,tgl:tgl.value,toko:toko.value.trim(),ket:ket.value.trim()};bulan=tgl.value.slice(0,7);edit=null;simpan();pergi("home")}},
jumlah,jenis,kat,sub,tgl,h("details",{},h("summary",{},"Opsi lain"),toko,ket,buku,sifat),h("button",{className:"utama"},"Simpan"));
f.style.display="grid";f.style.gap="10px";
let yakin=false;const hapus=edit&&btn("Hapus transaksi",e=>{if(!yakin){yakin=true;e.target.textContent="Yakin hapus?";return}S.tx[edit]={hapus:true,u:Date.now()};edit=null;simpan();pergi("riwayat")});
return[h("h1",{},edit?"Ubah transaksi":"Catat"),h("div",{className:"grid"},ikon),f,hapus]},
riwayat(){const j={Masuk:"in",Keluar:"out"}[saring];return[h("h1",{},"Riwayat"),pilihBulan(),h("div",{className:"row"},["Semua","Masuk","Keluar"].map(x=>btn(x,()=>{saring=x;gambar()},x===saring?"on":""))),daftar(diBulan().filter(([,t])=>!j||t.jenis===j))]},
laporan(){const b=diBulan(),k=kategori(),tot=jml(b,"out"),W=["#0f6b4f","#3b82f6","#f59e0b","#ec4899","#8b5cf6","#14b8a6"];
let p=0;const pie=h("div");pie.style.cssText="width:170px;height:170px;border-radius:50%;margin:auto;background:"+(tot?"conic-gradient("+k.map(([,v],i)=>W[i%6]+" "+p/tot*100+"% "+(p+=v)/tot*100+"%").join()+")":"#dfe8e4");
const th=bulan.slice(0,4),data=(setahun?NB.map((n,i)=>[n,semua().filter(([,t])=>t.tgl.startsWith(th+"-"+String(i+1).padStart(2,"0")))]):[[NB[+bulan.slice(5)-1],b]]).map(([n,a])=>[n,jml(a,"in"),jml(a,"out")]),maks=Math.max(...data.flatMap(x=>x.slice(1)));
const tahun=[...new Set(semua().map(([,t])=>t.tgl.slice(0,4)))].map(y=>{const a=semua().filter(([,t])=>t.tgl.startsWith(y));return info(y,"+"+rp(jml(a,"in"))+" / -"+rp(jml(a,"out")))});
return[h("h1",{},"Laporan"),pilihBulan(),data.map(([n,i,o])=>{const g=garis(o,maks);g.style.background="#f59e0b";return h("div",{},h("small",{},n+": masuk "+rp(i)+", keluar "+rp(o)),garis(i,maks),g)}),btn(setahun?"Lihat bulan ini saja":"Lihat setahun",()=>{setahun=!setahun;gambar()}),pie,k.map(([n,v],i)=>{const r=info("● "+n,rp(v));r.firstChild.style.color=W[i%6];return r}),h("b",{},"Per tahun"),tahun]},
anggaran(){const k=Object.fromEntries(kategori()),total=Object.values(S.anggaran).reduce((a,b)=>a+b,0),pakai=Object.keys(S.anggaran).reduce((a,n)=>a+(k[n]||0),0);
const pil=h("select",{},Object.keys(pohon().out).map(x=>new Option(x))),bts=h("input",{type:"number",min:0,placeholder:"Batas per bulan (0 = hapus)"});
return[h("h1",{},"Anggaran"),pilihBulan(),h("div",{className:"hero"},"Anggaran bulanan",h("b",{},rp(total)),"Terpakai "+rp(pakai)+" · Sisa "+rp(total-pakai)),
Object.entries(S.anggaran).map(([n,v])=>h("div",{className:"card"},n+": "+rp(k[n]||0)+" / "+rp(v)+((k[n]||0)>v?" (lewat batas)":""),garis(k[n]||0,v))),pil,bts,btn("Simpan anggaran",()=>{if(+bts.value>0)S.anggaran[pil.value]=+bts.value;else delete S.anggaran[pil.value];simpan();gambar()},"utama")]},
usaha(){const a=semua().filter(([,t])=>t.buku==="Usaha Ekspor"),o=jml(a,"out"),i=jml(a,"in");return[h("h1",{},"Usaha Ekspor"),h("div",{className:"hero"},"Total biaya",h("b",{},rp(o))),info("Penjualan",rp(i)),info("Belum balik modal",rp(Math.max(0,o-i))),daftar(a.slice(0,10))]},
atur(){const j=h("select",{},new Option("Pengeluaran","out"),new Option("Pemasukan","in")),k=h("input",{placeholder:"Kategori"}),s=h("input",{placeholder:"Subkategori"}),msg=h("small");
const file=h("input",{type:"file",accept:".json",onchange:async e=>{try{const d=JSON.parse(await e.target.files[0].text());for(const[id,t]of Object.entries(d.tx))if(!S.tx[id]||t.u>S.tx[id].u)S.tx[id]=t;S.kat.push(...(d.kat||[]));S.anggaran={...d.anggaran,...S.anggaran};simpan();msg.textContent="Data berhasil digabung."}catch(x){msg.textContent="File tidak bisa dibaca."}}});
return[h("h1",{},"Atur"),h("b",{},"Tambah kategori"),j,k,s,btn("Tambahkan",()=>{if(!k.value.trim())return;S.kat.push([j.value,k.value.trim(),s.value.trim()||"Umum"]);simpan();k.value=s.value="";msg.textContent="Kategori ditambahkan."},"utama"),h("b",{},"Data"),btn("Ekspor data",()=>h("a",{href:URL.createObjectURL(new Blob([JSON.stringify(S)])),download:"bukukas-"+hari()+".json"}).click()),h("label",{},"Gabungkan file ekspor",file),msg]}};
let mode="out";
function catat(j){mode=j;edit=null;pergi("catat")}
function gambar(){const x=location.hash.slice(1),p=hal[x]?x:"home";
$("m").replaceChildren(...[p!=="home"&&btn("← Kembali",()=>history.back()),hal[p]()].flat(3).filter(Boolean));
$("n").replaceChildren(...[["home","🏠 Home"],["riwayat","📋 Riwayat"],["catat","+"],["laporan","📊 Laporan"],["atur","⚙️ Atur"]].map(([id,n])=>id==="catat"?btn(n,()=>catat("out"),"plus"):btn(n,()=>pergi(id),id===p?"on":"")))}
onhashchange=()=>{buka=false;if(location.hash!=="#catat")edit=null;gambar();scrollTo(0,0)};
gambar();if("serviceWorker"in navigator)navigator.serviceWorker.register("sw.js").catch(()=>{});
