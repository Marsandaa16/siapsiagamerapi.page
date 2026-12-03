/* =========================================================
   SCRIPT.JS - INTERAKTIVITAS PEMBELAJARAN GEOGRAFI
   1. Navigasi 10 Anatomi & Pelacak Alur Belajar
   2. Peta Konsep Interaktif
   3. Kontrol Media Proyeksi (Slide Materi)
   4. Narasi Audio Web Speech API
   5. Filter Layer & Inspektur Peta KRB Merapi
   6. Evaluasi Investigasi Spasial & Kuis HOTS Otomatis
   ========================================================= */

// 1. NAVIGASI ANTAR-BAGIAN & ALUR BELAJAR (PAHAMI -> SELIDIKI -> BERLATIH -> UJI)
const navButtons = document.querySelectorAll('.nav-btn');
const sections = document.querySelectorAll('.page-section');

function goToSection(sectionId) {
  // Aktifkan section target
  sections.forEach(sec => sec.classList.remove('active'));
  const target = document.getElementById(sectionId);
  if (target) target.classList.add('active');

  // Update tombol menu aktif
  navButtons.forEach(btn => {
    btn.classList.toggle('active', btn.dataset.target === sectionId);
  });

  // Update indikator Alur Belajar (Slide 1)
  updateLearningFlow(sectionId);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

navButtons.forEach(btn => {
  btn.addEventListener('click', () => goToSection(btn.dataset.target));
});

function updateLearningFlow(sectionId) {
  document.querySelectorAll('.pill').forEach(p => p.classList.remove('active'));
  if (['beranda', 'tujuan', 'peta-konsep', 'materi', 'multimedia'].includes(sectionId)) {
    document.getElementById('flow-pahami').classList.add('active');
  } else if (sectionId === 'geospasial') {
    document.getElementById('flow-selidiki').classList.add('active');
  } else if (sectionId === 'aktivitas') {
    document.getElementById('flow-berlatih').classList.add('active');
  } else {
    document.getElementById('flow-uji').classList.add('active');
  }
}

// 2. DATA & INTERAKSI PETA KONSEP
const conceptDetails = [
  "<strong>1. Karakteristik Vulkanik:</strong> Gunung Merapi bertipe strato (kerucut berlapis) dengan magma andesitik-basaltik kental yang membentuk kubah lava di puncak. Runtuhan kubah lava memicu awan panas guguran (pyroclastic density currents).",
  "<strong>2. Zonasi Spasial (KRB):</strong> PVMBG membagi lereng Merapi menjadi KRB III (sangat berbahaya dekat puncak & hulu sungai), KRB II (potensi awan panas & lontaran batu), serta KRB I (potensi lahar dingin di bantaran sungai).",
  "<strong>3. Status Peringatan Dini:</strong> Pemantauan seismik, deformasi (EDM/tiltmeter), dan geokimia gas menentukan 4 level status: Normal (I), Waspada (II), Siaga (III), dan Awas (IV).",
  "<strong>4. Siklus Mitigasi Bencana:</strong> Prabencana (pemetaan KRB, rambu evakuasi, tas siaga), Saat Bencana (evakuasi ke barak aman, masker/kacamata abu), dan Pascabencana (pembersihan abu, kewaspadaan lahar hujan)."
];

function showConceptDetail(index) {
  document.getElementById('concept-detail').innerHTML = conceptDetails[index];
}

// 3. MEDIA PROYEKSI: SLIDE RINGKAS MATERI INTI
const slidesData = [
  {
    title: "Slide 1: Mengapa Gunung Merapi Sangat Aktif?",
    body: `<p>Gunung Merapi (2.968 mdpl) terletak di zona subduksi Lempeng Indo-Australia di bawah Lempeng Eurasia, membentuk busur vulkanik Kuarter di Jawa bagian tengah.</p>
           <ul>
             <li><strong>Tipe Erupsi Khas:</strong> Erupsi efusif-eksplosif berupa pertumbuhan dan guguran kubah lava (<em>Merapi-type eruption</em>).</li>
             <li><strong>Bahaya Primer:</strong> Awan panas guguran (suhu 300–700°C, kecepatan >100 km/jam), guguran lava pijar, dan hujan abu vulkanik.</li>
           </ul>`
  },
  {
    title: "Slide 2: Bahaya Sekunder (Banjir Lahar Hujan)",
    body: `<p>Ancaman Merapi tidak berhenti ketika letusan selesai. Jutaan meter kubik material piroklastik yang menumpuk di lereng atas akan terbawa air hujan lebat.</p>
           <ul>
             <li><strong>Mekanisme:</strong> Air hujan bercampur abu, pasir, dan bongkah batu membentuk aliran lumpur pekat berdaya rusak tinggi.</li>
             <li><strong>Jalur Utama:</strong> Mengikuti lembah sungai berhulu di Merapi (Kali Gendol, Kali Kuning, Kali Boyong, Kali Krasak, Kali Putih).</li>
           </ul>`
  },
  {
    title: "Slide 3: Pemahaman Kawasan Rawan Bencana (KRB)",
    body: `<p>Peta KRB digunakan sebagai acuan tata ruang dan evakuasi penduduk:</p>
           <ul>
             <li><strong>KRB III (Merah Tua):</strong> Kawasan puncak dan lembah hulu sungai; dilarang untuk hunian tetap.</li>
             <li><strong>KRB II (Oranye):</strong> Berpotensi terlanda awan panas dan hujan batu; wajib dikosongkan saat status Siaga/Awas.</li>
             <li><strong>KRB I (Kuning):</strong> Sepanjang bantaran sungai; rawan banjir lahar saat hujan lebat di puncak.</li>
           </ul>`
  },
  {
    title: "Slide 4: Adaptasi & Kearifan Lokal Lereng Merapi",
    body: `<p>Masyarakat lereng Merapi memadukan teknologi pemantauan modern (BPPTKG) dengan ketangguhan komunitas:</p>
           <ul>
             <li><strong>Sistem Sister Village (Desa Bersaudara):</strong> Kemitraan desa di KRB III dengan desa penyangga di zona aman sebelum erupsi terjadi.</li>
             <li><strong>Komunitas Radio & Jalin Merapi:</strong> Penyebaran informasi cepat dan akurat untuk mencegah hoaks kebencanaan.</li>
           </ul>`
  }
];

let currentSlide = 0;

function renderSlide() {
  const slide = slidesData[currentSlide];
  document.getElementById('slide-indicator').textContent = `Slide ${currentSlide + 1} dari ${slidesData.length}`;
  document.getElementById('slide-content').innerHTML = `<h3>${slide.title}</h3>${slide.body}`;
  document.getElementById('prev-slide').disabled = currentSlide === 0;
  document.getElementById('next-slide').disabled = currentSlide === slidesData.length - 1;
}

function changeSlide(step) {
  currentSlide = Math.max(0, Math.min(slidesData.length - 1, currentSlide + step));
  renderSlide();
}

// 4. AUDIO NARASI BERBASIS JAVASCRIPT (WEB SPEECH API)
function playNarration() {
  if (!('speechSynthesis' in window)) {
    alert('Browser Anda tidak mendukung pemutar suara otomatis. Silakan baca transkrip narasi di bawah.');
    return;
  }
  window.speechSynthesis.cancel();
  const text = "Berbeda dengan letusan eksplosif vertikal raksasa, karakteristik khas Gunung Merapi modern adalah pertumbuhan kubah lava di puncak yang tidak stabil. Ketika kubah lava runtuh akibat gravitasi atau dorongan magma, terbentuklah awan panas guguran yang meluncur menuruni lembah sungai dengan kecepatan lebih dari 100 kilometer per jam dan suhu mencapai 600 derajat Celsius. Masyarakat lereng Merapi menyebut gulungan awan piroklastik putih keabu-abuan ini sebagai wedhus gembel.";
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'id-ID';
  utterance.rate = 0.98;
  window.speechSynthesis.speak(utterance);
}

function stopNarration() {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

// 5. EKSPLORASI GEOSPASIAL: TOGGLE LAYER & INSPEKTUR OBJEK PETA
function toggleMapLayer(layerId, isVisible) {
  const layer = document.getElementById(layerId);
  if (layer) {
    layer.style.display = isVisible ? 'inline' : 'none';
  }
}

function inspectZone(title, description) {
  document.getElementById('map-inspector').innerHTML = `
    <h4>${title}</h4>
    <p>${description}</p>
  `;
}

// 6. AKTIVITAS INVESTIGASI SPASIAL
function evaluateInvestigation() {
  const decision = document.getElementById('decision-select').value;
  const arg = document.getElementById('evidence-arg').value.trim();
  const feedback = document.getElementById('investigation-feedback');

  if (!decision) {
    alert('Pilih salah satu keputusan tindakan mitigasi terlebih dahulu.');
    return;
  }

  feedback.classList.remove('hidden');
  if (decision === 'B') {
    feedback.innerHTML = `
      <strong>✅ Analisis Geospasial Tepat!</strong>
      <p>Meskipun berjarak 11 km dari puncak (di luar zona utama guguran kubah lava), posisi bantaran Kali Gendol termasuk <strong>KRB I</strong> yang sangat rentan terhadap <strong>banjir lahar hujan</strong> ketika curah hujan tinggi menggerus endapan material vulkanik di puncak.</p>
      <p><em>Argumen Anda:</em> "${arg || 'Tidak dituliskan'}"</p>
    `;
  } else {
    feedback.innerHTML = `
      <strong>⚠️ Perlu Tinjauan Ulang Bukti Spasial:</strong>
      <p>Jarak 11 km memang berada di luar radius utama awan panas puncak, tetapi lokasi berada tepat di <strong>bantaran Kali Gendol (KRB I)</strong> saat puncak diguyur hujan lebat. Bahaya utama yang mengancam adalah <strong>banjir lahar hujan</strong> sehingga warga wajib segera menjauhi alur sungai.</p>
    `;
  }
}

// 7. EVALUASI KUIS HOTS OTOMATIS (5 SOAL)
const quizQuestions = [
  {
    q: "1. Karakteristik khas erupsi Gunung Merapi modern yang membedakannya dari letusan tipe Plinian adalah...",
    options: [
      "Pembentukan dan runtuhnya kubah lava yang menghasilkan awan panas guguran",
      "Aliran lava basaltik sangat encer yang membentuk perisai landai",
      "Letusan freatik bawah laut yang memicu tsunami regional",
      "Kaldera raksasa tanpa aktivitas kubah lava di puncak"
    ],
    answer: 0,
    explanation: "Erupsi tipe Merapi dicirikan oleh pertumbuhan kubah lava kental yang labil di puncak sehingga runtuhannya memicu awan panas guguran."
  },
  {
    q: "2. Sebuah desa terletak 14 km dari puncak Merapi, tetapi permukimannya berada di bantaran Kali Putih yang berhulu di puncak. Saat hujan lebat terjadi pascaerupsi, ancaman utama desa tersebut adalah...",
    options: [
      "Lontaran batu pijar berdiameter besar",
      "Gas beracun kawah puncak",
      "Banjir lahar hujan (lahar dingin)",
      "Intrusi magma dangkal"
    ],
    answer: 2,
    explanation: "Material piroklastik di hulu sungai yang terbawa air hujan lebat akan mengalir sepanjang lembah sungai sebagai banjir lahar hujan hingga jarak belasan kilometer."
  },
  {
    q: "3. Dalam peta Kawasan Rawan Bencana (KRB) Gunung Merapi, zona berwarna merah tua yang berada di sekitar puncak dan hulu sungai serta tidak diperbolehkan untuk hunian tetap adalah...",
    options: ["KRB I", "KRB II", "KRB III", "Zona Penyangga"],
    answer: 2,
    explanation: "KRB III (merah tua) adalah zona paling dekat dengan sumber erupsi dan alur hulu sungai yang paling sering terlanda awan panas."
  },
  {
    q: "4. Apabila BPPTKG menaikkan status Gunung Merapi dari Level II (Waspada) ke Level III (Siaga), langkah kesiapsiagaan paling tepat bagi warga di KRB III adalah...",
    options: [
      "Menunggu hingga abu vulkanik masuk ke dalam rumah baru berkemas",
      "Menyiapkan Tas Siaga Bencana dan mengevakuasi kelompok rentan lebih awal ke barak aman",
      "Mendekati bibir kawah untuk mendokumentasikan kubah lava",
      "Mengabaikan arahan BPBD selama belum terdengar suara dentuman"
    ],
    answer: 1,
    explanation: "Pada status Level III (Siaga), potensi erupsi meningkat nyata sehingga kelompok rentan (lansia, balita, ibu hamil, disabilitas) harus dievakuasi lebih awal."
  },
  {
    q: "5. Program 'Sister Village' (Desa Bersaudara) di kawasan lereng Merapi merupakan bentuk mitigasi nonstruktural yang bertujuan untuk...",
    options: [
      "Membangun bendungan sabo penahan sedimen lahar di hulu sungai",
      "Memasang seismograf otomatis di pos pengamatan gunung api",
      "Menghubungkan desa rawan bencana dengan desa penyangga aman agar proses pengungsian terencana",
      "Menambang pasir vulkanik secara massal di kawasan puncak"
    ],
    answer: 2,
    explanation: "Sister Village adalah kerja sama antardesa berbasis komunitas sehingga warga desa KRB III sudah memiliki tempat pengungsian dan logistik pasti di desa penyangga."
  }
];

function renderQuiz() {
  const form = document.getElementById('quiz-form');
  form.innerHTML = quizQuestions.map((item, idx) => `
    <div class="quiz-item">
      <p><strong>${item.q}</strong></p>
      ${item.options.map((opt, optIdx) => `
        <label class="quiz-option">
          <input type="radio" name="q${idx}" value="${optIdx}"> ${opt}
        </label>
      `).join('')}
    </div>
  `).join('');
}

function submitQuiz() {
  let score = 0;
  let reviewHtml = '';

  quizQuestions.forEach((item, idx) => {
    const selected = document.querySelector(`input[name="q${idx}"]:checked`);
    const userAns = selected ? parseInt(selected.value, 10) : -1;
    const isCorrect = userAns === item.answer;
    if (isCorrect) score += 20;

    reviewHtml += `
      <p style="margin-top:8px;">
        <strong>Soal ${idx + 1}:</strong> ${isCorrect ? '✅ Benar' : '❌ Kurang Tepat'} — ${item.explanation}
      </p>
    `;
  });

  const resultPanel = document.getElementById('quiz-result');
  resultPanel.classList.remove('hidden');
  resultPanel.innerHTML = `
    <h3>Skor Akhir Anda: ${score} / 100</h3>
    <p><strong>Status Ketercapaian:</strong> ${score >= 80 ? 'Tuntas (Sangat Baik)' : 'Belum Tuntas — Pelajari kembali materi dan ulangi kuis.'}</p>
    <hr style="margin:10px 0; border-color:#cbd5e1;">
    ${reviewHtml}
  `;
}

function resetQuiz() {
  renderQuiz();
  document.getElementById('quiz-result').classList.add('hidden');
}

// Inisialisasi awal saat halaman localhost dimuat
renderSlide();
renderQuiz();