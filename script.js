document.getElementById("formTransaksi").addEventListener("submit", function(e) {
    e.preventDefault();

    let nama = document.getElementById("nama").value;
    let jumlah = document.getElementById("jumlah").value;
    let kategori = document.getElementById("kategori").value;
    let error = document.getElementById("error");

    if (nama === "" || jumlah === "" || kategori === "") {
        error.textContent = "Semua input wajib diisi!";
        error.style.color = "red";
    } else {
        alert("Transaksi berhasil disimpan!");
        error.textContent = "";
        this.reset();
    }
});
