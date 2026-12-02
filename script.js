// Konfigurasi Nomor WhatsApp Dapur Papa Ndut (0881080613910 -> 62881080613910)
const nomorWA = "62881080613910";

// Fungsi pembantu agar tidak terblokir pop-up browser
function bukaWhatsApp(pesan) {
    const urlWA = `https://wa.me/${nomorWA}?text=${encodeURIComponent(pesan)}`;
    const tabBaru = window.open(urlWA, '_blank');

    // Jika browser memblokir tab baru (pop-up blocker), buka langsung di tab ini
    if (!tabBaru || tabBaru.closed || typeof tabBaru.closed === 'undefined') {
        window.location.href = urlWA;
    }
}

// Fungsi tombol + dan - untuk mengubah jumlah pesanan (Qty)
function ubahQty(inputId, perubahan) {
    const input = document.getElementById(inputId);
    let nilaiSekarang = parseInt(input.value) || 1;
    let nilaiBaru = nilaiSekarang + perubahan;

    if (nilaiBaru < 1) {
        nilaiBaru = 1;
    }
    input.value = nilaiBaru;
}

// Fungsi menjaga agar input angka manual tidak kurang dari 1
function validasiQty(inputElement) {
    let nilai = parseInt(inputElement.value);
    if (isNaN(nilai) || nilai < 1) {
        inputElement.value = 1;
    }
}

// 1. Fungsi khusus pesan Cheesecuit (Varian + Qty + Total Harga)
function pesanCheesecuit() {
    const varianDipilih = document.getElementById("varian-cheesecuit").value;
    const qty = Math.max(1, parseInt(document.getElementById("qty-cheesecuit").value) || 1);
    const hargaSatuan = 15000;
    const totalHarga = hargaSatuan * qty;

    const pesan = `Halo Dapur Papa Ndut, saya ingin memesan:\n\n*Cheesecuit Lumer*\n- Varian Rasa: *${varianDipilih}*\n- Jumlah: *${qty} cup*\n- Harga Satuan: Rp ${hargaSatuan.toLocaleString('id-ID')}\n- Estimasi Subtotal: *Rp ${totalHarga.toLocaleString('id-ID')}*\n\nMohon info ketersediaan stok dan total ongkirnya. Terima kasih!`;

    bukaWhatsApp(pesan);
}

// 2. Fungsi khusus pesan Chicken Crumble (Pendamping + Qty + Total Harga)
function pesanCrumble() {
    const pendamping = document.getElementById("pendamping-crumble").value;
    const qty = Math.max(1, parseInt(document.getElementById("qty-crumble").value) || 1);
    const hargaSatuan = 17000;
    const totalHarga = hargaSatuan * qty;

    const pesan = `Halo Dapur Papa Ndut, saya ingin memesan:\n\n*Chicken Crumble*\n- Pilihan Pendamping: *${pendamping}*\n- Jumlah: *${qty} pcs*\n- Harga Satuan: Rp ${hargaSatuan.toLocaleString('id-ID')}\n- Estimasi Subtotal: *Rp ${totalHarga.toLocaleString('id-ID')}*\n\nMohon info ketersediaan stok dan total ongkirnya. Terima kasih!`;

    bukaWhatsApp(pesan);
}

// 3. Fungsi khusus pesan Frozen Pack (Qty + Total Harga)
function pesanFrozen() {
    const qty = Math.max(1, parseInt(document.getElementById("qty-frozen").value) || 1);
    const hargaSatuan = 70000;
    const totalHarga = hargaSatuan * qty;

    const pesan = `Halo Dapur Papa Ndut, saya ingin memesan:\n\n*Frozen Chicken Crumble (Isi 10)*\n- Jumlah: *${qty} pack*\n- Harga Satuan: Rp ${hargaSatuan.toLocaleString('id-ID')}\n- Estimasi Subtotal: *Rp ${totalHarga.toLocaleString('id-ID')}*\n\nMohon info ketersediaan stok dan total ongkirnya. Terima kasih!`;

    bukaWhatsApp(pesan);
}

// 4. Fungsi konsultasi Catering Acara / Kantor
function pesanCatering() {
    const pesan = `Halo Dapur Papa Ndut, saya tertarik untuk pesan *Catering Acara / Kantor*.\n\nBerikut rencana detail acara saya:\n- Tanggal Acara: \n- Estimasi Jumlah Porsi/Box: \n- Menu yang Diminati (Cheesecuit / Chicken Crumble): \n\nMohon info paket dan penawaran harganya ya. Terima kasih!`;

    bukaWhatsApp(pesan);
}

// 5. Fungsi kirim Kotak Saran langsung ke WhatsApp
function kirimSaran(event) {
    event.preventDefault();

    const nama = document.getElementById("nama-pengirim").value.trim() || "Pelanggan Dapur Papa Ndut";
    const kategori = document.getElementById("kategori-saran").value;
    const isiSaran = document.getElementById("isi-saran").value.trim();

    if (!isiSaran) return;

    const pesan = `*KOTAK SARAN - DAPUR PAPA NDUT*\n\nNama: ${nama}\nKategori: ${kategori}\nSaran / Masukan:\n"${isiSaran}"\n\nTerima kasih, sukses terus untuk Dapur Papa Ndut!`;

    bukaWhatsApp(pesan);
    document.getElementById("form-saran").reset();
}

// 6. Fungsi tombol WhatsApp melayang (Floating Button)
function pesanTanya(event) {
    if (event) event.preventDefault();
    const pesan = "Halo Dapur Papa Ndut, saya mau tanya-tanya seputar Cheesecuit, Chicken Crumble, atau paket Catering-nya.";

    bukaWhatsApp(pesan);
}