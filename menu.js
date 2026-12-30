const css=el("style",`[hidden]{display:none!important}main{padding-bottom:90px}
nav{position:fixed;left:0;right:0;bottom:0;display:flex;background:var(--card);border-top:1px solid var(--line);padding:6px 4px calc(6px + env(safe-area-inset-bottom))}
nav button{border:0;background:none;font-size:11px;padding:4px 0;flex:1;line-height:1.5}nav button.aktif{color:var(--brand);font-weight:700}nav span{display:block;font-size:20px}`);document.head.append(css);
const induk=id=>$(id).closest("section"),cepatS=induk("cepat"),riwayat=induk("list"),tambahS=induk("tambah"),cadang=induk("ekspor");
document.querySelector("header").append($("bulan").parentNode);
const saring=el("select");opsi(saring,["Pengeluaran","Pemasukan","Semua"]);
const cari=el("input");cari.placeholder="Cari keterangan atau kategori";
riwayat.prepend(el("b","Riwayat"),saring,cari);
let tab="keluar";
const nav=el("nav"),TAB=[["keluar","➖","Keluar"],["masuk","➕","Masuk"],["riwayat","📋","Riwayat"],["laporan","📊","Laporan"],["usaha","🚢","Usaha"],["atur","⚙️","Atur"]];
function saringList(){const q=cari.value.toLowerCase(),j={Pengeluaran:"out",Pemasukan:"in"}[saring.value];
for(const r of $("list").children)r.hidden=!(r.textContent.toLowerCase().includes(q)&&(!j||r.querySelector("."+j)))}
function atur(){
cepatS.hidden=tab!=="keluar";$("f").hidden=tab!=="keluar"&&tab!=="masuk";riwayat.hidden=tab!=="riwayat";tambahS.hidden=cadang.hidden=tab!=="atur";
[...kotak.children].forEach((s,i)=>s.hidden=tab!==["laporan","atur","usaha","laporan","laporan"][i]);
kotak.hidden=!["laporan","usaha","atur"].includes(tab);
[...nav.children].forEach((b,i)=>b.className=TAB[i][0]===tab?"aktif":"");saringList()}
function buka(t){tab=t;if(t==="keluar"&&$("jenis").value==="in"){$("jenis").value="out";isiKat()}if(t==="masuk"&&$("jenis").value!=="in"){$("jenis").value="in";isiKat()}atur();scrollTo(0,0)}
TAB.forEach(([id,ikon,nama])=>{const b=el("button");b.type="button";b.append(el("span",ikon),nama);b.onclick=()=>buka(id);nav.append(b)});
document.body.append(nav);
const lama=tampil;tampil=function(){lama();atur()};
saring.onchange=cari.oninput=saringList;
const keForm=()=>{tab=$("jenis").value==="in"?"masuk":"keluar";atur()};
$("cepat").addEventListener("click",e=>{if(e.target.closest("button"))keForm()});
$("list").addEventListener("click",e=>{if(e.target.textContent==="Ubah"){keForm();scrollTo(0,0)}});
$("jenis").addEventListener("change",keForm);
buka("keluar");
