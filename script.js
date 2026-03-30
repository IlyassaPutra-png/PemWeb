const btnDaftar = document.querySelector('.register-btn');

btnDaftar.addEventListener('click', function(e) {
  e.preventDefault();
  alert('Terima kasih! Pendaftaran TechConf 2024 segera dibuka.');
});

const heading = document.getElementById('hero-heading');
heading.innerText = 'TechConf 2024 – Edisi Spesial';

const pesertaEl = document.querySelector('.stat-number');
const btnTambah = document.getElementById('btn-tambah');

btnTambah.addEventListener('click', function() {
  let nilai = parseInt(pesertaEl.innerText, 10);
  nilai = nilai + 1;
  pesertaEl.innerText = nilai;
});

const tiketBtn = document.querySelector('.cta-button');
if (tiketBtn) {
  tiketBtn.addEventListener('click', function(e) {
    e.preventDefault();
    const originalText = tiketBtn.innerText;
    const originalColor = tiketBtn.style.backgroundColor || '#e94560';
    tiketBtn.innerText = 'Memproses...';
    tiketBtn.style.backgroundColor = '#94a3b8';

    setTimeout(function() {
      tiketBtn.innerText = originalText;
      tiketBtn.style.backgroundColor = originalColor;
    }, 2000);
  });
}

const speakerCards = document.querySelectorAll('.speaker');
speakerCards.forEach(function(card) {
  card.addEventListener('click', function() {
    speakerCards.forEach(function(item) {
      item.classList.remove('active');
    });
    card.classList.add('active');
  });
});

const namaPeserta = document.getElementById('nama-peserta');
const btnDaftarForm = document.getElementById('btn-daftar');
const pesanDaftar = document.getElementById('pesan-daftar');

if (btnDaftarForm) {
  btnDaftarForm.addEventListener('click', function(e) {
    e.preventDefault();
    const nama = namaPeserta.value.trim();

    if (nama === '') {
      pesanDaftar.innerText = 'Nama tidak boleh kosong!';
      pesanDaftar.style.color = '#ef4444';
      return;
    }

    if (nama.length < 3) {
      pesanDaftar.innerText = 'Nama minimal 3 karakter!';
      pesanDaftar.style.color = '#f97316';
      return;
    }

    pesanDaftar.innerText = `Halo, ${nama}! Kamu terdaftar di TechConf 2024.`;
    pesanDaftar.style.color = '#22c55e';
    namaPeserta.value = '';
  });
}

//Soal 4
//A1:
// Error karena class yang dipanggil tidak sesuai dengan HTML.
// Di js pakai .register-buttons, sedangkan di HTML .register-btn.

// A2:
// Error karena elemen dengan id hero-heading tidak ada, jadi nilainya null.
// maka tidak bisa diubah.

// A3:
// Ada dua bug:
// Salah class (stat-numbers, harusnya stat-number)
// Nilai masih string, jadi harus pakai parseInt() supaya bisa ditambahin


