function tentukanStatus(nilai) {
  let status = nilai >= 60 ? "Lulus" : "Tidak Lulus";
  return status;
}

function validasi(nama, nilaiText) {
  if (nama === "") {
    return "Nama wajib diisi!";
  }
  if (nilaiText === "") {
    return "Nilai wajib diisi!";
  }
  let nilai = Number(nilaiText);
  if (isNaN(nilai) || nilai < 0 || nilai > 100) {
    return "Nilai harus berada pada rentang 0–100!";
  }
  return "";
}

let inputNama = document.querySelector("#nama");
let inputNilai = document.querySelector("#nilai");
let hasil = document.querySelector("#hasil");
let daftar = document.querySelector("#daftar");
let tombol = document.querySelector("#btnProses");

function tambahRiwayat(teks) {
  let item = document.createElement("li");
  item.textContent = teks + " ";

  let tombolHapus = document.createElement("button");
  tombolHapus.textContent = "Hapus";
  tombolHapus.addEventListener("click", function () {
    item.remove();
  });

  item.appendChild(tombolHapus);
  daftar.appendChild(item);
}

function prosesNilai() {
  let nama = inputNama.value.trim();
  let nilaiText = inputNilai.value.trim();

  let pesanError = validasi(nama, nilaiText);

  if (pesanError !== "") {
    hasil.textContent = pesanError;
    hasil.style.color = "red";
    return;
  }

  let nilai = Number(nilaiText);
  let status = tentukanStatus(nilai);
  let teksHasil = nama + " — " + nilai + " — " + status;

  hasil.textContent = teksHasil;
  hasil.style.color = status === "Lulus" ? "green" : "orange";

  tambahRiwayat(teksHasil);
  inputNama.value = "";
  inputNilai.value = "";
  inputNama.focus();
}

tombol.addEventListener("click", prosesNilai);


