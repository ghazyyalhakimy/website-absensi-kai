const DIV=["Sumber Daya Manusia","Keuangan & Akuntansi","Sarana (Lokomotif/KA)","Prasarana (Jalan Rel)","Operasi & Perjalanan KA","Angkutan Barang","Teknologi Informasi","Pengamanan (Security)","Aset & Umum","Lainnya"];
const $=id=>document.getElementById(id);
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const today=()=>new Date().toLocaleDateString("sv-SE");
const fmt=d=>new Date(d+"T00:00").toLocaleDateString("id-ID",{weekday:"long",day:"numeric",month:"long",year:"numeric"});
let user=null,records=[],csrfToken="",mode="",stream=null,raf=0;

function toast(message,bad=false){
  const element=document.createElement("div");
  element.className="toast"+(bad?" bad":"");
  element.textContent=message;
  document.body.appendChild(element);
  setTimeout(()=>element.remove(),3200);
}

async function api(action,payload,method="POST"){
  const headers={};
  const options={method,headers,credentials:"same-origin"};
  if(method==="POST"){
    headers["Content-Type"]="application/json";
    if(csrfToken)headers["X-CSRF-Token"]=csrfToken;
    options.body=JSON.stringify(payload||{});
  }
  const response=await fetch("api.php?action="+encodeURIComponent(action),options);
  let data;
  try{data=await response.json()}catch(e){throw new Error("Respons server tidak dapat dibaca.")}
  if(!response.ok)throw new Error(data.message||"Permintaan gagal.");
  return data;
}

function applyState(data){
  user=data.user;
  records=Array.isArray(data.records)?data.records:[];
  csrfToken=data.csrfToken||"";
  showApp();
}

function options(selected){
  $("rDiv").innerHTML=DIV.map(d=>`<option${d===selected?" selected":""}>${esc(d)}</option>`).join("");
}
options();

function tab(login){
  $("fL").classList.toggle("hide",!login);
  $("fR").classList.toggle("hide",login);
  $("tL").classList.toggle("on",login);
  $("tR").classList.toggle("on",!login);
  $("aErr").textContent="";
}
$("tL").onclick=()=>tab(true);
$("tR").onclick=()=>tab(false);

$("bR").onclick=async()=>{
  const nim=$("rNim").value.trim(),nama=$("rNama").value.trim(),password=$("rPw").value;
  if(!/^\d{5,15}$/.test(nim))return $("aErr").textContent="NIM harus berupa angka (5–15 digit).";
  if(nama.length<3)return $("aErr").textContent="Nama lengkap wajib diisi.";
  if(password.length<6)return $("aErr").textContent="Password minimal 6 karakter.";
  try{
    const data=await api("register",{nim,nama,divisi:$("rDiv").value,password});
    toast(data.message);
    tab(true);
    $("lNim").value=nim;
    $("lPw").focus();
    $("rPw").value="";
  }catch(error){$("aErr").textContent=error.message}
};

$("bL").onclick=async()=>{
  try{
    const data=await api("login",{nim:$("lNim").value.trim(),password:$("lPw").value});
    applyState(data);
  }catch(error){$("aErr").textContent=error.message}
};

$("bOut").onclick=async()=>{
  try{
    await api("logout");
    user=null;records=[];csrfToken="";
    $("lPw").value="";
    show("auth");
  }catch(error){toast(error.message,true)}
};

function show(pageName){
  $("auth").classList.toggle("hide",pageName!=="auth");
  $("app").classList.toggle("hide",pageName!=="app");
  if(pageName==="auth")document.body.style.background="";
}

function showApp(){
  show("app");
  $("av").textContent=user.nama[0].toUpperCase();
  $("hNama").textContent=user.nama;
  $("hDiv").textContent="NIM "+user.nim+" · "+user.divisi;
  $("zTgl").value=today();
  page("home");
  render();
}

function page(pageName){
  ["home","riwayat","izin","profil"].forEach(name=>
    $("p-"+name).classList.toggle("hide",name!==pageName)
  );
  document.querySelectorAll("nav button").forEach(button=>
    button.classList.toggle("on",button.dataset.p===pageName)
  );
  if(pageName==="profil"){
    $("eNim").value=user.nim;
    $("eNama").value=user.nama;
    $("eDiv").innerHTML=DIV.map(d=>`<option${d===user.divisi?" selected":""}>${esc(d)}</option>`).join("");
    $("ePw").value="";
  }
  window.scrollTo(0,0);
}
document.querySelectorAll("nav button").forEach(button=>button.onclick=()=>page(button.dataset.p));

function render(){
  const record=records.find(item=>item.tgl===today());
  $("sIn").textContent=record&&record.masuk||"--:--";
  $("sOut").textContent=record&&record.pulang||"--:--";
  $("bIn").disabled=!!record;
  $("bPl").disabled=!(record&&record.masuk&&!record.pulang);

  const count=status=>records.filter(item=>item.status===status).length;
  $("sum").innerHTML=["Hadir","Terlambat","Izin","Sakit"]
    .map(status=>`<div><b>${count(status)}</b><span>${status}</span></div>`).join("");

  const sorted=[...records].sort((a,b)=>b.tgl.localeCompare(a.tgl));
  $("list").innerHTML=sorted.length?sorted.map(item=>
    `<div class="row"><div><b>${fmt(item.tgl)}</b><br><small>${item.masuk?`Masuk ${esc(item.masuk)} · Pulang ${esc(item.pulang||"-")}`:esc(item.ket||"-")}</small></div><span class="pill ${esc(item.status)}">${esc(item.status)}</span></div>`
  ).join(""):`<div class="empty">Belum ada riwayat kehadiran.</div>`;
}

setInterval(()=>{
  $("clk").textContent=new Date().toLocaleTimeString("en-GB");
  $("tgl").textContent=fmt(today());
},1000);

$("bZ").onclick=async()=>{
  const tanggal=$("zTgl").value,keterangan=$("zKet").value.trim(),jenis=$("zJenis").value;
  if(!tanggal||keterangan.length<3)return toast("Lengkapi tanggal dan keterangan.",true);
  try{
    const data=await api("leave",{tanggal,keterangan,jenis});
    applyState(data);
    $("zKet").value="";
    toast(jenis+" berhasil diajukan.");
    page("riwayat");
  }catch(error){toast(error.message,true)}
};

$("bE").onclick=async()=>{
  const nama=$("eNama").value.trim(),password=$("ePw").value;
  if(nama.length<3)return toast("Nama tidak boleh kosong.",true);
  if(password&&password.length<6)return toast("Password baru minimal 6 karakter.",true);
  try{
    const data=await api("profile",{nama,divisi:$("eDiv").value,password});
    applyState(data);
    page("profil");
    toast("Profil diperbarui.");
  }catch(error){toast(error.message,true)}
};

function openScan(scanMode){
  mode=scanMode;
  $("mT").textContent="Scan QR Absen "+(scanMode==="masuk"?"Masuk":"Pulang");
  $("mMsg").textContent="Arahkan kamera ke QR yang ditampilkan admin.";
  $("mod").classList.add("on");
  if(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia){
    navigator.mediaDevices.getUserMedia({video:{facingMode:"environment"}})
      .then(mediaStream=>{stream=mediaStream;$("vid").srcObject=mediaStream;$("vid").play();tick()})
      .catch(()=>{$("mMsg").textContent="Kamera tidak dapat diakses. Gunakan tombol foto di bawah."});
  }else $("mMsg").textContent="Gunakan tombol foto di bawah untuk memotret QR.";
}

function closeScan(){
  cancelAnimationFrame(raf);
  if(stream)stream.getTracks().forEach(track=>track.stop());
  stream=null;
  $("vid").srcObject=null;
  $("mod").classList.remove("on");
}

const canvas=document.createElement("canvas");
const context=canvas.getContext("2d",{willReadFrequently:true});

function tick(){
  const video=$("vid");
  if(video.readyState>=2&&video.videoWidth){
    canvas.width=video.videoWidth;canvas.height=video.videoHeight;
    context.drawImage(video,0,0);
    const qr=jsQR(context.getImageData(0,0,canvas.width,canvas.height).data,canvas.width,canvas.height);
    if(qr&&qr.data)return result(qr.data);
  }
  raf=requestAnimationFrame(tick);
}

$("fl").onchange=event=>{
  const file=event.target.files[0];
  if(!file)return;
  const image=new Image();
  image.onload=()=>{
    const scale=Math.min(1,1000/Math.max(image.width,image.height));
    canvas.width=image.width*scale;canvas.height=image.height*scale;
    context.drawImage(image,0,0,canvas.width,canvas.height);
    const qr=jsQR(context.getImageData(0,0,canvas.width,canvas.height).data,canvas.width,canvas.height);
    if(qr&&qr.data)result(qr.data);
    else $("mMsg").textContent="QR tidak terbaca. Coba foto lagi lebih dekat & terang.";
    URL.revokeObjectURL(image.src);
  };
  image.src=URL.createObjectURL(file);
  event.target.value="";
};

async function result(text){
  const qr=text.trim().toUpperCase();
  if(!qr.startsWith("KAI-D2-")){
    $("mMsg").textContent="QR tidak valid. Gunakan QR resmi dari admin.";
    if(stream)tick();
    return;
  }
  const kind=qr.includes("PULANG")?"pulang":qr.includes("MASUK")?"masuk":"";
  if(kind!==mode){
    $("mMsg").textContent="Ini QR absen "+kind+". Pilih tombol yang sesuai.";
    if(stream)tick();
    return;
  }
  closeScan();
  try{
    const data=await api("attendance",{qr,mode});
    applyState(data);
    const time=records.find(item=>item.tgl===today());
    toast("Absen "+(mode==="masuk"?"masuk":"pulang")+" tercatat pukul "+(mode==="masuk"?time.masuk:time.pulang)+" ✔");
  }catch(error){toast(error.message,true)}
}

$("bIn").onclick=()=>openScan("masuk");
$("bPl").onclick=()=>openScan("pulang");
$("mX").onclick=closeScan;

async function initialize(){
  try{
    const data=await api("me",null,"GET");
    if(data.authenticated)applyState(data);
    else{csrfToken=data.csrfToken||"";show("auth")}
  }catch(error){
    show("auth");
    $("aErr").textContent=error.message+" Jalankan aplikasi melalui Laragon dan siapkan database.";
  }
}
initialize();
