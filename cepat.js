[["☕","Ngopi","ngopi","out","Jajan dan makan luar","Ngopi"],["🛒","Online shop","belanja","out","Lainnya","Tak terduga"],["🍚","Beras","beras","out","Dapur","Beras"],["⛽","Bensin","bensin","out","Transportasi","Bensin"],["🏠","Rumah","rumah","out","Perlengkapan rumah","Sabun dan deterjen"],["💰","Pemasukan","koin","in","Proyek freelance","Pelunasan"]].forEach(([ikon,nama,anim,j,k,s])=>{
const b=el("button"),i=el("span",ikon);b.type="button";b.append(i,nama);
b.onclick=()=>{$("jenis").value=j;isiKat();$("kat").value=k;isiSub();$("sub").value=s;$("buku").value="Pribadi";$("toko").value=nama==="Online shop"?"Online shop":"";
i.className="";void i.offsetWidth;i.className=anim;$("jumlah").focus({preventScroll:true});setTimeout(()=>$("f").scrollIntoView({behavior:"smooth"}),700)};
$("cepat").append(b)});
