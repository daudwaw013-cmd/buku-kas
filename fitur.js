const kotak=el("div");kotak.style.display="grid";kotak.style.gap="14px";document.querySelector("main").insertBefore(kotak,$("f").nextSibling.nextSibling);
function bagian(judul,...isi){const s=el("section");s.append(el("b",judul),...isi);return s}
function baris(a,b){const r=el("div","","row");r.append(el("span",a),el("b",b));return r}
function batang(v,maks,warna){const d=el("div");d.style.cssText=`height:8px;border-radius:4px;width:${maks?v/maks*100:0}%;background:${warna}`;return d}
const W=["#2a9d8f","#e76f51","#e9c46a","#457b9d","#9b5de5","#f4a261","#80b918","#d1495b"],NB=["Jan","Feb","Mar","Apr","Mei","Jun","Jul","Agu","Sep","Okt","Nov","Des"];
const dasar=tampil;
tampil=function(){
dasar();
const a=Object.values(S.tx).filter(t=>!t.hapus&&t.jenis!=="pindah"),jml=(x,j)=>x.reduce((s,t)=>s+(t.jenis===j?t.jumlah:0),0);
const bulan=$("bulan").value,th=bulan.slice(0,4),bln=a.filter(t=>t.tgl.startsWith(bulan));
const k={};bln.filter(t=>t.jenis==="out").forEach(t=>k[t.kat]=(k[t.kat]||0)+t.jumlah);
const urut=Object.entries(k).sort((x,y)=>y[1]-x[1]),tot=jml(bln,"out");
let p=0;const pie=el("div");pie.style.cssText="width:180px;height:180px;border-radius:50%;margin:auto";
pie.style.background=tot?`conic-gradient(${urut.map(([,v],i)=>`${W[i%8]} ${p/tot*100}% ${(p+=v)/tot*100}%`).join()})`:"var(--line)";
const ket=urut.map(([n,v],i)=>{const r=baris("● "+n,rp(v)+" ("+Math.round(v/tot*100)+"%)");r.firstChild.style.color=W[i%8];return r});
const per=NB.map((n,i)=>{const x=a.filter(t=>t.tgl.startsWith(th+"-"+String(i+1).padStart(2,"0")));return[n,jml(x,"in"),jml(x,"out")]}),maks=Math.max(...per.flatMap(x=>x.slice(1)));
const bar=per.flatMap(([n,i,o])=>[baris(n,rp(i)+" / "+rp(o)),batang(i,maks,"var(--in)"),batang(o,maks,"var(--out)")]);
const thn=[...new Set(a.map(t=>t.tgl.slice(0,4)))].sort().flatMap(y=>{const x=a.filter(t=>t.tgl.startsWith(y));return[baris(y+" masuk",rp(jml(x,"in"))),baris(y+" keluar",rp(jml(x,"out")))]});
const ag=S.anggaran=S.anggaran||{};
const pilih=el("select");opsi(pilih,Object.keys(pohon().out));
const batas=el("input");batas.type="number";batas.min=0;batas.placeholder="Batas per bulan (0 = hapus)";
const tb=el("button","Simpan anggaran");tb.onclick=()=>{if(+batas.value>0)ag[pilih.value]=+batas.value;else delete ag[pilih.value];simpan()};
const daftar=Object.entries(ag).flatMap(([n,v])=>{const u=k[n]||0,r=baris(n+(u>v?" (lewat batas)":u>=v*.8?" (hampir habis)":""),rp(u)+" / "+rp(v));return[r,batang(Math.min(u,v),v,u>=v*.8?"var(--out)":"var(--in)")]});
const us=a.filter(t=>t.buku==="Usaha Ekspor"),ub=us.filter(t=>t.tgl.startsWith(bulan));
kotak.replaceChildren(
bagian("Pengeluaran bulan ini",pie,...ket),
bagian("Anggaran",...daftar,pilih,batas,tb),
bagian("Usaha Ekspor",baris("Biaya bulan ini",rp(jml(ub,"out"))),baris("Total biaya",rp(jml(us,"out"))),baris("Total penjualan",rp(jml(us,"in"))),baris("Belum balik modal",rp(Math.max(0,jml(us,"out")-jml(us,"in"))))),
bagian("Bulanan "+th+" (masuk / keluar)",...bar),
bagian("Per tahun",...thn));
};
$("kat").addEventListener("change",()=>{if(/ekspor/i.test($("kat").value))$("buku").value="Usaha Ekspor";else $("buku").value="Pribadi"});
tampil();
