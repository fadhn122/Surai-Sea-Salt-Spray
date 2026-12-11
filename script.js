// Nomor WhatsApp penjual (awali 62, tanpa 0 dan tanpa +)
var nomorWA = "6283832279958";

// Fungsi dijalankan saat tombol "Hitung Total" ditekan
function hitung() {
  // 1. Ambil isi form
  var nama = document.getElementById("nama").value;
  var j30 = document.getElementById("jumlah30").value;
  var j100 = document.getElementById("jumlah100").value;

  // 2. Validasi: nama harus diisi, jumlah tidak boleh minus, minimal beli 1 botol
  if (nama == "" || j30 < 0 || j100 < 0 || (j30 == 0 && j100 == 0)) {
    alert("Nama harus diisi dan pilih minimal 1 botol!");
    return false;
  }

  // 3. Hitung total: harga 30 ml = 18000, harga 100 ml = 40000
  var total = (j30 * 18000) + (j100 * 40000);
  var totalTulisan = "Rp" + total.toLocaleString("id-ID");

  // 4. Susun rincian pesanan
  var rincian = "";
  if (j30 > 0) {
    rincian = rincian + "30 ml x " + j30;
  }
  if (j100 > 0) {
    if (rincian != "") {
      rincian = rincian + ", ";
    }
    rincian = rincian + "100 ml x " + j100;
  }

  // 5. Tampilkan hasil di halaman dan munculkan kotaknya
  document.getElementById("teksHasil").innerHTML =
    "Halo <b>" + nama + "</b>, pesanan kamu: Sea Salt Spray " + rincian +
    ". Total: <b>" + totalTulisan + "</b>";
  document.getElementById("hasil").style.display = "block";

  // 6. Siapkan tautan WhatsApp berisi pesanan
  var pesan = "Halo SURAI, saya " + nama + " mau pesan Sea Salt Spray " +
              rincian + " (" + totalTulisan + ").";
  document.getElementById("linkWA").href =
    "https://wa.me/" + nomorWA + "?text=" + encodeURIComponent(pesan);

  // 7. Batalkan pengiriman form supaya halaman tidak dimuat ulang
  return false;
}