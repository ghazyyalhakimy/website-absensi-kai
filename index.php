<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Absensi Magang · KAI Divre II Sumbar</title>
<link rel="stylesheet" href="styles.css">
</head>
<body>

<!-- AUTH -->
<section id="auth" class="auth hide">
  <div class="card">
    <div class="logo"><i>🚆</i><div><b>Absensi Magang</b><small>PT KAI · Divre II Sumatera Barat</small></div></div>
    <div class="tabs"><button id="tL" class="on">Masuk</button><button id="tR">Daftar</button></div>
    <form id="fL" onsubmit="return false">
      <label>NIM</label><input id="lNim" inputmode="numeric" autocomplete="username" placeholder="Nomor Induk Mahasiswa">
      <label>Password</label><input id="lPw" type="password" autocomplete="current-password" placeholder="••••••••">
      <button class="btn" id="bL">Masuk</button>
    </form>
    <form id="fR" class="hide" onsubmit="return false">
      <label>NIM</label><input id="rNim" inputmode="numeric" placeholder="Contoh: 2110123456">
      <label>Nama Lengkap</label><input id="rNama" placeholder="Nama sesuai KTM">
      <label>Divisi Penempatan</label>
      <select id="rDiv"></select>
      <label>Password</label><input id="rPw" type="password" autocomplete="new-password" placeholder="Minimal 6 karakter">
      <button class="btn" id="bR">Buat Akun</button>
    </form>
    <div class="err" id="aErr"></div>
  </div>
</section>

<!-- APP -->
<section id="app" class="hide">
  <div class="stripe"></div>
  <header class="top"><div class="in">
    <div style="display:flex;gap:12px;align-items:center"><div class="av" id="av"></div><div><small>Selamat datang,</small><h2 id="hNama"></h2><small id="hDiv"></small></div></div>
    <button class="out" id="bOut">Keluar</button>
  </div></header>
  <main class="wrap pull">

    <div id="p-home">
      <div class="card">
        <small style="color:var(--mut)" id="tgl"></small>
        <div class="clock" id="clk"></div>
        <div class="stat" style="margin-top:12px">
          <div><b id="sIn">--:--</b><span>Absen Masuk</span></div>
          <div><b id="sOut">--:--</b><span>Absen Pulang</span></div>
        </div>
        <div class="scan">
          <button class="in-b" id="bIn"><span>📷</span>QR Absen Masuk<small>Scan QR dari admin</small></button>
          <button class="out-b" id="bPl"><span>🏁</span>QR Absen Pulang<small>Scan QR dari admin</small></button>
        </div>
      </div>
      <div class="card"><h3>Ringkasan Kehadiran</h3>
        <div class="stat" style="grid-template-columns:repeat(4,1fr)" id="sum"></div>
      </div>
    </div>

    <div id="p-riwayat" class="hide"><div class="card"><h3>Riwayat Kehadiran</h3><div id="list"></div></div></div>

    <div id="p-izin" class="hide"><div class="card"><h3>Ajukan Izin / Sakit</h3>
      <label>Jenis</label><select id="zJenis"><option>Izin</option><option>Sakit</option></select>
      <label>Tanggal</label><input type="date" id="zTgl">
      <label>Keterangan</label><textarea id="zKet" rows="3" placeholder="Alasan singkat…"></textarea>
      <button class="btn alt" id="bZ">Kirim Pengajuan</button>
    </div></div>

    <div id="p-profil" class="hide"><div class="card"><h3>Edit Profil</h3>
      <label>NIM</label><input id="eNim" disabled>
      <label>Nama Lengkap</label><input id="eNama">
      <label>Divisi</label><select id="eDiv"></select>
      <label>Password Baru <small>(kosongkan jika tidak diganti)</small></label><input id="ePw" type="password">
      <button class="btn" id="bE">Simpan Perubahan</button>
    </div></div>
  </main>
  <nav><div>
    <button data-p="home" class="on"><span>🏠</span>Beranda</button>
    <button data-p="riwayat"><span>🗓️</span>Riwayat</button>
    <button data-p="izin"><span>📝</span>Izin/Sakit</button>
    <button data-p="profil"><span>👤</span>Profil</button>
  </div></nav>
</section>

<!-- SCAN MODAL -->
<div class="modal" id="mod"><div class="card">
  <h3 id="mT">Scan QR</h3>
  <video id="vid" playsinline muted></video>
  <p style="font-size:13px;color:var(--mut);margin-top:10px" id="mMsg">Arahkan kamera ke QR yang ditampilkan admin.</p>
  <label class="btn alt" style="display:block;text-align:center;cursor:pointer;margin-top:12px">📁 Ambil / Unggah Foto QR
    <input type="file" id="fl" accept="image/*" capture="environment" class="hide"></label>
  <button class="btn ghost" id="mX">Tutup</button>
</div></div>

<script src="https://cdnjs.cloudflare.com/ajax/libs/jsQR/1.4.0/jsQR.min.js"></script>
<script src="script.js"></script>
</body>
</html>
