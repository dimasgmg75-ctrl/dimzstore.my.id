document.addEventListener("DOMContentLoaded", function () {
    const orderForm = document.getElementById("orderForm");
    if (orderForm) {
        orderForm.addEventListener("submit", function (e) {
            e.preventDefault(); // Mencegah reload halaman
            
            // Mengambil data dari form
            const noHp = document.getElementById("noHp").value;
            const paket = document.getElementById("pilihanPaket").value;
            const metode = document.getElementById("metodeBayar").value;
            
            // Nomor WhatsApp Penjual (Ganti dengan nomor WA Tokomu, pakai format kode negara tanpa '+')
            const nomorAdmin = "6281234567890"; 
            
            // Menyusun template pesan text otomatis
            const pesan = `Halo DIMZSTORE, saya ingin membeli paket internet:%0A%0A`
                        + `📱 Nomor Tujuan: ${noHp}%0A`
                        + `📦 Paket: ${paket}%0A`
                        + `💳 Metode Bayar: ${metode}%0A%0A`
                        + `Mohon info detail pembayarannya ya. Terima kasih!`;
            
            // Redirect ke link WhatsApp API
            window.open(`https://api.whatsapp.com/send?phone=${085783758847}&text=${pesan}`, '_blank');
        });
    }
});