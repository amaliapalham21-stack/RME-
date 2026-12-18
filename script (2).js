// Contoh data pasien fiktif untuk memperlihatkan isi dashboard saat pertama dibuka.
// Jangan mengganti data contoh dengan identitas pasien yang sebenarnya.
const initialPatients = [
  {
    nomorRm: "100001",
    nama: "Nadia Putri",
    tanggalLahir: "1998-04-12",
    jenisKelamin: "Perempuan",
    alamat: "Jl. Melati No. 12, Kota Sejahtera",
    pelayanan: "Rawat Jalan",
    poliklinik: "Poli Umum",
    ruangPerawatan: "",
    dokter: "dr. Maya Lestari",
    diagnosis: "Pemeriksaan kesehatan umum"
  },
  {
    nomorRm: "100002",
    nama: "Raka Pratama",
    tanggalLahir: "1985-09-23",
    jenisKelamin: "Laki-laki",
    alamat: "Jl. Kenanga No. 8, Kota Sejahtera",
    pelayanan: "Rawat Inap",
    poliklinik: "",
    ruangPerawatan: "Ruang Mawar - Kamar 201",
    dokter: "dr. Arif Nugraha",
    diagnosis: "Observasi demam"
  },
  {
    nomorRm: "100003",
    nama: "Siti Rahma",
    tanggalLahir: "2001-01-30",
    jenisKelamin: "Perempuan",
    alamat: "Jl. Anggrek No. 4, Kota Sejahtera",
    pelayanan: "Rawat Jalan",
    poliklinik: "Poli Penyakit Dalam",
    ruangPerawatan: "",
    dokter: "dr. Dina Puspita",
    diagnosis: "Konsultasi kesehatan"
  },
  {
    nomorRm: "100004",
    nama: "Bima Saputra",
    tanggalLahir: "1976-06-05",
    jenisKelamin: "Laki-laki",
    alamat: "Jl. Cendana No. 17, Kota Sejahtera",
    pelayanan: "Rawat Inap",
    poliklinik: "",
    ruangPerawatan: "Ruang Melati - Kamar 105",
    dokter: "dr. Arif Nugraha",
    diagnosis: "Pemantauan kondisi umum"
  }
];

// Data disimpan di memori selama halaman terbuka; muat ulang akan mengembalikan data demo.
let patients = [...initialPatients];

// Ambil elemen halaman yang akan diperbarui atau digunakan untuk interaksi.
const patientForm = document.querySelector("#patient-form");
const patientSearch = document.querySelector("#patient-search");
const patientTableBody = document.querySelector("#patient-table-body");
const emptyState = document.querySelector("#empty-state");
const patientCount = document.querySelector("#patient-count");
const formMessage = document.querySelector("#form-message");
const totalPatientsElement = document.querySelector("#total-pasien");
const inpatientElement = document.querySelector("#total-inap");
const outpatientElement = document.querySelector("#total-jalan");
const birthDateInput = document.querySelector("#tanggal-lahir");
const serviceInput = document.querySelector("#pelayanan");
const polyclinicInput = document.querySelector("#poliklinik");
const polyclinicRequiredMark = document.querySelector("#polyclinic-required-mark");
const roomInput = document.querySelector("#ruang-perawatan");
const roomRequiredMark = document.querySelector("#room-required-mark");

// Batasi tanggal lahir agar tidak bisa memilih tanggal di masa depan.
birthDateInput.max = new Date().toISOString().split("T")[0];

// Kedua field tetap terlihat; field yang sesuai dengan pelayanan menjadi wajib diisi.
function updateServiceFields() {
  const isOutpatient = serviceInput.value === "Rawat Jalan";
  const isInpatient = serviceInput.value === "Rawat Inap";
  polyclinicInput.required = isOutpatient;
  polyclinicRequiredMark.hidden = !isOutpatient;
  roomInput.required = isInpatient;
  roomRequiredMark.hidden = !isInpatient;

  if (!isOutpatient) {
    polyclinicInput.value = "";
  }
  if (!isInpatient) {
    roomInput.value = "";
  }
}

// Format tanggal ISO menjadi format tanggal lokal Indonesia untuk tampilan tabel.
function formatDate(dateString) {
  const date = new Date(`${dateString}T00:00:00`);
  return new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  }).format(date);
}

// Buat satu sel tabel dan gunakan textContent agar input pengguna diperlakukan sebagai teks.
function createTextCell(value, className = "") {
  const cell = document.createElement("td");
  cell.textContent = value;
  if (className) {
    cell.className = className;
  }
  return cell;
}

// Perbarui total pasien dan jumlah untuk masing-masing jenis pelayanan.
function renderStatistics() {
  const inpatientCount = patients.filter((patient) => patient.pelayanan === "Rawat Inap").length;
  const outpatientCount = patients.filter((patient) => patient.pelayanan === "Rawat Jalan").length;

  totalPatientsElement.textContent = patients.length;
  inpatientElement.textContent = inpatientCount;
  outpatientElement.textContent = outpatientCount;
}

// Tampilkan data yang cocok dengan pencarian; seluruh data pasien menjadi sumber statistik.
function renderPatients(searchTerm = "") {
  const normalizedSearch = searchTerm.trim().toLocaleLowerCase("id-ID");
  const filteredPatients = patients.filter((patient) => {
    const searchableValues = [
      patient.nomorRm,
      patient.nama,
      patient.tanggalLahir,
      patient.jenisKelamin,
      patient.alamat,
      patient.pelayanan,
      patient.poliklinik,
      patient.ruangPerawatan,
      patient.dokter,
      patient.diagnosis
    ];

    return searchableValues.some((value) =>
      value.toLocaleLowerCase("id-ID").includes(normalizedSearch)
    );
  });

  patientTableBody.replaceChildren();

  filteredPatients.forEach((patient) => {
    const row = document.createElement("tr");
    row.append(
      createTextCell(patient.nomorRm),
      createTextCell(patient.nama, "patient-name"),
      createTextCell(formatDate(patient.tanggalLahir)),
      createTextCell(patient.jenisKelamin)
    );

    const serviceCell = document.createElement("td");
    const serviceBadge = document.createElement("span");
    serviceBadge.className = `service-badge ${
      patient.pelayanan === "Rawat Inap" ? "service-inap" : "service-jalan"
    }`;
    serviceBadge.textContent = patient.pelayanan;
    serviceCell.append(serviceBadge);
    row.append(
      serviceCell,
      createTextCell(patient.poliklinik || "—"),
      createTextCell(patient.ruangPerawatan || "—"),
      createTextCell(patient.dokter),
      createTextCell(patient.diagnosis)
    );

    const actionCell = document.createElement("td");
    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "delete-button";
    deleteButton.textContent = "Hapus";
    deleteButton.setAttribute("aria-label", `Hapus data ${patient.nama}`);
    deleteButton.addEventListener("click", () => deletePatient(patient.nomorRm));
    actionCell.append(deleteButton);
    row.append(actionCell);

    patientTableBody.append(row);
  });

  emptyState.hidden = filteredPatients.length > 0;
  patientCount.textContent = `Menampilkan ${filteredPatients.length} dari ${patients.length} pasien`;
  renderStatistics();
}

// Hapus pasien berdasarkan nomor rekam medis, lalu tampilkan ulang tabel dan statistik.
function deletePatient(nomorRm) {
  const patient = patients.find((item) => item.nomorRm === nomorRm);
  if (!patient) {
    return;
  }

  const confirmed = window.confirm(`Hapus data pasien ${patient.nama} (${patient.nomorRm})?`);
  if (!confirmed) {
    return;
  }

  patients = patients.filter((item) => item.nomorRm !== nomorRm);
  renderPatients(patientSearch.value);
  formMessage.textContent = `Data ${patient.nama} berhasil dihapus.`;
  formMessage.classList.add("success");
}

// Tambahkan data dari formulir setelah validasi bawaan browser dan pemeriksaan nomor RM.
patientForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formMessage.textContent = "";
  formMessage.classList.remove("success");

  const formData = new FormData(patientForm);
  const newPatient = {
    nomorRm: formData.get("nomorRm").trim(),
    nama: formData.get("nama").trim(),
    tanggalLahir: formData.get("tanggalLahir"),
    jenisKelamin: formData.get("jenisKelamin"),
    alamat: formData.get("alamat").trim(),
    pelayanan: formData.get("pelayanan"),
    poliklinik: formData.get("poliklinik") || "",
    ruangPerawatan: (formData.get("ruangPerawatan") || "").trim(),
    dokter: formData.get("dokter"),
    diagnosis: formData.get("diagnosis").trim()
  };

  if (!/^[0-9]{6}$/.test(newPatient.nomorRm)) {
    formMessage.textContent = "Nomor Rekam Medis harus terdiri dari tepat 6 angka.";
    formMessage.classList.remove("success");
    document.querySelector("#nomor-rm").focus();
    return;
  }

  const normalizedRecordNumber = newPatient.nomorRm.toLocaleLowerCase("id-ID");
  const duplicateRecordNumber = patients.some(
    (patient) => patient.nomorRm.toLocaleLowerCase("id-ID") === normalizedRecordNumber
  );

  if (duplicateRecordNumber) {
    formMessage.textContent = "Nomor Rekam Medis sudah digunakan. Gunakan nomor yang berbeda.";
    formMessage.classList.remove("success");
    document.querySelector("#nomor-rm").focus();
    return;
  }

  patients.unshift(newPatient);
  patientForm.reset();
  updateServiceFields();
  birthDateInput.max = new Date().toISOString().split("T")[0];
  formMessage.textContent = `Data pasien ${newPatient.nama} berhasil ditambahkan.`;
  formMessage.classList.add("success");
  renderPatients(patientSearch.value);
});

// Pencarian langsung memfilter tabel saat pengguna mengetik.
patientSearch.addEventListener("input", () => {
  renderPatients(patientSearch.value);
});

// Tampilkan poliklinik untuk rawat jalan atau ruang untuk rawat inap.
serviceInput.addEventListener("change", updateServiceFields);

// Tampilkan data awal ketika halaman selesai dimuat.
updateServiceFields();
renderPatients();
