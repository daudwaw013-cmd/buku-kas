const $=i=>document.getElementById(i),rp=n=>"Rp"+n.toLocaleString("id-ID");
const awal={out:{"Dapur":["Beras","Lauk dan sayur","Minyak dan bumbu","Gas","Galon"],"Perlengkapan rumah":["Sabun dan deterjen","Alat rumah","Perbaikan"],"Tempat tinggal":["Sewa/kos","KPR","Iuran"],"Tagihan":["Listrik","Air","Internet","Pulsa"],"Transportasi":["Bensin","Parkir","Tol","Ojek online","Transportasi umum","Servis"],"Kesehatan":["Obat","Dokter","BPJS","Asuransi"],"Pendidikan":["SPP","Buku","Kursus"],"Jajan dan makan luar":["Ngopi","Jajan","Makan di luar","Pesan antar"],"Lifestyle":["Nongkrong","Hobi","Streaming","Skincare","Pakaian","Liburan"],"Keluarga dan sosial":["Orang tua","Arisan","Kado","Zakat dan donasi"],"Cicilan":["Kendaraan","Barang","Pinjaman"],"Pajak dan biaya":["STNK","PBB","Admin bank","Bunga dan denda"],"Biaya kerja":["Internet kerja","Software","Alat","Potongan platform"],"Biaya web ekspor":["Kredit edit web","Domain dan hosting","Biaya web lainnya"],"Biaya ekspor":["Sampel","Dokumen dan izin","Ongkos kirim","Promosi"],"Lainnya":["Tak terduga"]},
in:{"Proyek freelance":["Pelunasan","Uang muka (DP)"],"Kerja lepas lain":["Harian","Komisi","Jualan"],"Penjualan ekspor":["Penjualan"],"Bantuan dan hadiah":["Keluarga","THR","Hadiah"],"Lain-lain":["Barang bekas","Cashback","Bunga"],"Gaji":["Gaji bulanan"]},
pindah:{"Transfer":["Tabungan","Investasi","Isi e-wallet","Modal usaha","Bayar pokok utang"]}};
let S={tx:{},kat:[]},aman=true,edit=null;
try{S=JSON.parse(localStorage.getItem("bukukas"))||S}catch(e){aman=false}
function simpan(){try{localStorage.setItem("bukukas",JSON.stringify(S))}catch(e){aman=false}tampil()}
function pohon(){const p=JSON.parse(JSON.stringify(awal));S.kat.forEach(([j,k,s])=>{p[j][k]=p[j][k]||[];if(!p[j][k].includes(s))p[j][k].push(s)});return p}
function opsi(el,a){el.replaceChildren(...a.map(x=>new Option(x)))}
function isiSub(){opsi($("sub"),pohon()[$("jenis").value][$("kat").value]);const k=$("kat").value;$("sifat").value=["Jajan dan makan luar","Lifestyle"].includes(k)?"Keinginan":["Cicilan","Pajak dan biaya"].includes(k)?"Kewajiban":"Kebutuhan"}
function isiKat(){opsi($("kat"),Object.keys(pohon()[$("jenis").value]));isiSub()}
function el(t,x,c){const e=document.createElement(t);e.textContent=x||"";if(c)e.className=c;return e}
function tampil(){
const semua=Object.entries(S.tx).filter(([,t])=>!t.hapus),jml=(a,j)=>a.reduce((s,[,t])=>s+(t.jenis===j?t.jumlah:0),0);
const bln=semua.filter(([,t])=>t.tgl.startsWith($("bulan").value)).sort((a,b)=>b[1].tgl.localeCompare(a[1].tgl));
$("saldo").textContent=rp(jml(semua,"in")-jml(semua,"out"));
$("info").textContent=aman?"Selisih semua pemasukan dan pengeluaran. Data tersimpan di perangkat ini.":"Penyimpanan tidak tersedia di tampilan ini. Data akan hilang saat ditutup.";
$("ringkas").textContent="Masuk "+rp(jml(bln,"in"))+", keluar "+rp(jml(bln,"out"));
$("list").replaceChildren(...bln.map(([id,t])=>{const r=el("div","","row tx"),a=el("div"),b=el("div"),u=el("button","Ubah"),h=el("button","Hapus");
a.append(el("div",t.ket||t.sub),el("small",[t.tgl,t.buku,t.kat,t.sub,t.toko,t.sifat].filter(Boolean).join(", ")));
u.onclick=()=>{edit=id;$("jenis").value=t.jenis;isiKat();$("kat").value=t.kat;isiSub();for(const k of["buku","sub","jumlah","tgl","toko","sifat","ket"])$(k).value=t[k]||"";$("simpan").textContent="Simpan perubahan";scrollTo(0,0)};
let yakin=false;h.onclick=()=>{if(!yakin){yakin=true;h.textContent="Yakin?";return}S.tx[id]={hapus:true,u:Date.now()};simpan()};
b.append(el("div",rp(t.jumlah),t.jenis),u,h);r.append(a,b);return r}))}
$("f").onsubmit=e=>{e.preventDefault();const t={u:Date.now()};for(const k of["jenis","buku","kat","sub","tgl","toko","ket"])t[k]=$(k).value.trim();t.sifat=t.jenis==="out"?$("sifat").value:"";t.jumlah=Number($("jumlah").value);
S.tx[edit||Date.now().toString(36)+Math.random().toString(36).slice(2)]=t;edit=null;$("jumlah").value=$("ket").value=$("toko").value="";$("simpan").textContent="Simpan";$("bulan").value=t.tgl.slice(0,7);simpan()};
$("jenis").onchange=isiKat;$("kat").onchange=isiSub;$("bulan").onchange=tampil;
$("tambah").onclick=()=>{const k=$("nk").value.trim(),s=$("ns").value.trim()||"Umum";if(!k)return;S.kat.push([$("jenis").value,k,s]);$("nk").value=$("ns").value="";simpan();isiKat()};
$("ekspor").onclick=()=>{const a=el("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(S)],{type:"application/json"}));a.download="bukukas-"+new Date().toISOString().slice(0,10)+".json";a.click()};
$("impor").onchange=async e=>{try{const d=JSON.parse(await e.target.files[0].text());for(const[id,t]of Object.entries(d.tx))if(!S.tx[id]||t.u>S.tx[id].u)S.tx[id]=t;S.kat.push(...d.kat);simpan();isiKat();alert("Data berhasil digabungkan.")}catch(x){alert("File tidak bisa dibaca. Pilih file ekspor Buku Kas.")}e.target.value=""};
const n=new Date(),hari=new Date(n-n.getTimezoneOffset()*6e4).toISOString().slice(0,10);$("tgl").value=hari;$("bulan").value=hari.slice(0,7);isiKat();tampil();
if("serviceWorker"in navigator)navigator.serviceWorker.register("sw.js").catch(()=>{});
