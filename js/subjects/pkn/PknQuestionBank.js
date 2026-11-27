(function (global) {
  'use strict';

  var chapters = [
    {
      id: 1,
      title: 'Sejarah Kelahiran Pancasila',
      subtitle: 'BPUPKI, Panitia Sembilan & Tokoh Perumus',
      color: '#FF5E62',
      accent: '#FFB347',
      bgSoft: '#FFF0F0',
      image: 'assets/pkn/images/bab1-sejarah.png',
      summary: 'Membahas sidang BPUPKI 29 Mei – 1 Juni 1945, Panitia Sembilan, serta usulan M. Yamin, Soepomo, dan Ir. Soekarno.'
    },
    {
      id: 2,
      title: 'Piagam Jakarta & Pengesahan',
      subtitle: '22 Juni, 18 Agustus 1945 & Hari Lahir Pancasila',
      color: '#F77F00',
      accent: '#FCBF49',
      bgSoft: '#FFF6E5',
      image: 'assets/pkn/images/bab2-piagam.png',
      summary: 'Membahas Naskah Piagam Jakarta, sikap persatuan mengubah sila pertama, pengesahan oleh PPKI, dan UUD 1945.'
    },
    {
      id: 3,
      title: 'Nilai Keteladanan Pancasila',
      subtitle: 'Iman, Akhlak, Nasionalisme, Gotong Royong & Musyawarah',
      color: '#0096C7',
      accent: '#48CAE4',
      bgSoft: '#EBF9FF',
      image: 'assets/pkn/images/bab3-keteladanan.png',
      summary: 'Membahas 6 nilai keteladanan para tokoh perumus Pancasila beserta contoh penerapannya di rumah dan sekolah.'
    },
    {
      id: 4,
      title: 'Pengertian, Fungsi & Ciri Norma',
      subtitle: 'Aturan Sosial, Manfaat & Sifat Norma',
      color: '#10B981',
      accent: '#6EE7B7',
      bgSoft: '#ECFDF5',
      image: 'assets/pkn/images/bab4-norma.png',
      summary: 'Membahas arti norma menurut KBBI, fungsi norma menciptakan ketertiban, serta ciri-ciri norma di masyarakat.'
    },
    {
      id: 5,
      title: 'Macam-Macam Norma',
      subtitle: 'Agama, Kesopanan, Kesusilaan & Hukum',
      color: '#9B5DE5',
      accent: '#F15BB5',
      bgSoft: '#F7EEFF',
      image: 'assets/pkn/images/bab5-macam-norma.png',
      summary: 'Membahas empat macam norma beserta sumber, sanksi, dan contoh perilaku nyata dalam kehidupan sehari-hari.'
    }
  ];

  var questions = [
    // ==================== BAB 1: SEJARAH KELAHIRAN PANCASILA (1-24) ====================
    {
      id: 1,
      chapterId: 1,
      question: 'Rumusan Pancasila pertama kali disampaikan dalam sidang BPUPKI pada tanggal ...',
      options: [
        '29 Mei – 1 Juni 1945',
        '17 Agustus – 18 Agustus 1945',
        '20 Mei – 22 Juni 1945',
        '1 Juni – 22 Juni 1945'
      ],
      correctIndex: 0,
      explanation: 'Dalam sidang BPUPKI, para tokoh menyampaikan gagasan rumusan dasar negara Pancasila pada tanggal 29 Mei sampai 1 Juni 1945.',
      illustrationType: 'calendar-mei'
    },
    {
      id: 2,
      chapterId: 1,
      question: 'Nama badan yang mengadakan sidang perumusan dasar negara pada 29 Mei – 1 Juni 1945 adalah ...',
      options: [
        'BPUPKI',
        'PBB',
        'OSIS',
        'ASEAN'
      ],
      correctIndex: 0,
      explanation: 'Rumusan Pancasila disampaikan dalam sidang BPUPKI tanggal 29 Mei – 1 Juni 1945.',
      illustrationType: 'calendar-mei'
    },
    {
      id: 3,
      chapterId: 1,
      question: 'Berikut ini yang termasuk anggota Panitia Sembilan adalah ...',
      options: [
        'Ki Hajar Dewantara dan Dr. Soetomo',
        'Ir. Soekarno, Mohammad Hatta, dan Achmad Soebardjo',
        'Jenderal Sudirman dan Bung Tomo',
        'Pangeran Diponegoro dan Sultan Hasanuddin'
      ],
      correctIndex: 1,
      explanation: 'Anggota Panitia Sembilan terdiri atas Ir. Soekarno, Mohammad Hatta, K.H.A. Wahid Hasyim, K.H. Kahar Muzakir, A.A. Maramis, Abikusno Tjokrosujoso, Achmad Soebardjo, Agus Salim, dan Muhammad Yamin.',
      illustrationType: 'panitia-sembilan'
    },
    {
      id: 4,
      chapterId: 1,
      question: 'Jumlah seluruh tokoh yang tergabung dalam Panitia Sembilan adalah ...',
      options: [
        '7 orang',
        '8 orang',
        '9 orang',
        '10 orang'
      ],
      correctIndex: 2,
      explanation: 'Sesuai namanya, Panitia Sembilan beranggotakan 9 tokoh bangsa yang merumuskan dasar negara.',
      illustrationType: 'panitia-sembilan'
    },
    {
      id: 5,
      chapterId: 1,
      question: 'Manakah pasangan tokoh yang keduanya merupakan anggota Panitia Sembilan?',
      options: [
        'K.H.A. Wahid Hasyim dan A.A. Maramis',
        'Ki Hajar Dewantara dan Pattimura',
        'R.A. Kartini dan Cut Nyak Dien',
        'Tuanku Imam Bonjol dan Antasari'
      ],
      correctIndex: 0,
      explanation: 'K.H.A. Wahid Hasyim (urutan ke-3) dan A.A. Maramis (urutan ke-5) termasuk sembilan anggota Panitia Sembilan.',
      illustrationType: 'panitia-sembilan'
    },
    {
      id: 6,
      chapterId: 1,
      question: 'Selain Ir. Soekarno dan Mohammad Hatta, tokoh Panitia Sembilan berikut ini adalah ...',
      options: [
        'Abikusno Tjokrosujoso, Agus Salim, dan K.H. Kahar Muzakir',
        'Dr. Cipto Mangunkusumo, Douwes Dekker, dan Suwardi Suryaningrat',
        'Kapitan Pattimura, Sisingamangaraja, dan Teuku Umar',
        'Ahmad Yani, Suprapto, dan S. Parman'
      ],
      correctIndex: 0,
      explanation: 'Abikusno Tjokrosujoso, Agus Salim, dan K.H. Kahar Muzakir adalah anggota resmi Panitia Sembilan.',
      illustrationType: 'panitia-sembilan'
    },
    {
      id: 7,
      chapterId: 1,
      question: 'Berikut ini adalah anggota Panitia Sembilan, KECUALI ...',
      options: [
        'Muhammad Yamin',
        'Achmad Soebardjo',
        'K.H.A. Wahid Hasyim',
        'Soepomo'
      ],
      correctIndex: 3,
      explanation: 'Soepomo menyampaikan usulan dasar negara pada 31 Mei 1945 di sidang BPUPKI, namun beliau tidak termasuk dalam daftar 9 anggota Panitia Sembilan.',
      illustrationType: 'panitia-sembilan'
    },
    {
      id: 8,
      chapterId: 1,
      question: 'Tokoh yang menyampaikan usulan dasar negara pada hari pertama sidang BPUPKI tanggal 29 Mei 1945 adalah ...',
      options: [
        'Ir. Soekarno',
        'Soepomo',
        'Muhammad Yamin',
        'Agus Salim'
      ],
      correctIndex: 2,
      explanation: 'Pada tanggal 29 Mei 1945, Muhammad Yamin menyampaikan usulan dasar negara baik secara lisan maupun tertulis.',
      illustrationType: 'scroll-lisan'
    },
    {
      id: 9,
      chapterId: 1,
      question: 'Muhammad Yamin menyampaikan usulan dasar negara Indonesia dalam dua bentuk, yaitu ...',
      options: [
        'Usulan lisan dan usulan tertulis',
        'Usulan gambar dan usulan lagu',
        'Usulan pantun dan usulan puisi',
        'Usulan rahasia dan usulan sandi'
      ],
      correctIndex: 0,
      explanation: 'Muhammad Yamin pada tanggal 29 Mei 1945 menyampaikan 5 usulan lisan dan 5 usulan tertulis.',
      illustrationType: 'scroll-lisan'
    },
    {
      id: 10,
      chapterId: 1,
      question: 'Manakah yang merupakan bagian dari usulan LISAN Muhammad Yamin pada tanggal 29 Mei 1945?',
      options: [
        'Persatuan, Kekeluargaan, dan Keseimbangan lahir dan batin',
        'Kebangsaan persatuan Indonesia dan Rasa kemanusiaan yang adil dan beradab',
        'Keadilan sosial bagi seluruh rakyat Indonesia dan Musyawarah',
        'Peri Kebangsaan, Peri Kemanusiaan, dan Peri Ketuhanan'
      ],
      correctIndex: 3,
      explanation: 'Lima usulan lisan Muhammad Yamin yaitu: (1) Peri Kebangsaan, (2) Peri Kemanusiaan, (3) Peri Ketuhanan, (4) Peri Kerakyatan, dan (5) Kesejahteraan Rakyat.',
      illustrationType: 'scroll-lisan'
    },
    {
      id: 11,
      chapterId: 1,
      question: 'Dalam usulan lisan Muhammad Yamin, butir keempat dan kelima berbunyi ...',
      options: [
        'Peri Kerakyatan dan Kesejahteraan Rakyat',
        'Musyawarah dan Keadilan Rakyat',
        'Gotong Royong dan Patriotisme',
        'Persatuan dan Kekeluargaan'
      ],
      correctIndex: 0,
      explanation: 'Urutan usulan lisan M. Yamin ke-4 adalah Peri Kerakyatan dan ke-5 adalah Kesejahteraan Rakyat.',
      illustrationType: 'scroll-lisan'
    },
    {
      id: 12,
      chapterId: 1,
      question: 'Manakah yang BUKAN termasuk 5 usulan lisan Muhammad Yamin?',
      options: [
        'Peri Kebangsaan',
        'Peri Kemanusiaan',
        'Peri Ketuhanan',
        'Keseimbangan lahir dan batin'
      ],
      correctIndex: 3,
      explanation: 'Keseimbangan lahir dan batin merupakan usulan dari Soepomo pada 31 Mei 1945, bukan usulan lisan M. Yamin.',
      illustrationType: 'scroll-lisan'
    },
    {
      id: 13,
      chapterId: 1,
      question: 'Dalam usulan TERTULIS Muhammad Yamin, bunyi poin pertama dan kedua adalah ...',
      options: [
        'Ketuhanan yang Maha Esa dan Kebangsaan persatuan Indonesia',
        'Peri Kebangsaan dan Peri Kemanusiaan',
        'Persatuan dan Kekeluargaan',
        'Musyawarah dan Keadilan rakyat'
      ],
      correctIndex: 0,
      explanation: 'Dalam usulan tertulisnya, Muhammad Yamin menuliskan poin ke-1 "Ketuhanan yang Maha Esa" dan poin ke-2 "Kebangsaan persatuan Indonesia".',
      illustrationType: 'scroll-tertulis'
    },
    {
      id: 14,
      chapterId: 1,
      question: 'Bunyi poin ketiga dalam usulan TERTULIS Muhammad Yamin adalah ...',
      options: [
        'Rasa kemanusiaan yang adil dan beradab',
        'Peri Kemanusiaan',
        'Kesejahteraan Rakyat',
        'Kekeluargaan'
      ],
      correctIndex: 0,
      explanation: 'Poin ke-3 usulan tertulis Muhammad Yamin berbunyi "Rasa kemanusiaan yang adil dan beradab".',
      illustrationType: 'scroll-tertulis'
    },
    {
      id: 15,
      chapterId: 1,
      question: 'Bunyi poin keempat dalam usulan TERTULIS Muhammad Yamin adalah ...',
      options: [
        'Kerakyatan yang dipimpin oleh hikmat kebijaksanaan dalam permusyawaratan/perwakilan',
        'Peri Kerakyatan bagi seluruh warga desa',
        'Musyawarah mufakat antarteman di sekolah',
        'Keseimbangan lahir dan batin bagi rakyat'
      ],
      correctIndex: 0,
      explanation: 'Poin ke-4 usulan tertulis M. Yamin adalah "Kerakyatan yang dipimpin oleh hikmat kebijaksanaan dalam permusyawaratan/perwakilan".',
      illustrationType: 'scroll-tertulis'
    },
    {
      id: 16,
      chapterId: 1,
      question: 'Pada usulan tertulis Muhammad Yamin, poin kelima berbunyi ...',
      options: [
        'Keadilan sosial bagi seluruh rakyat Indonesia',
        'Kesejahteraan rakyat dan persatuan',
        'Keadilan rakyat secara merata',
        'Gotong royong membangun bangsa'
      ],
      correctIndex: 0,
      explanation: 'Poin ke-5 usulan tertulis M. Yamin adalah "Keadilan sosial bagi seluruh rakyat Indonesia".',
      illustrationType: 'scroll-tertulis'
    },
    {
      id: 17,
      chapterId: 1,
      question: 'Pada tanggal 31 Mei 1945, tokoh yang menyampaikan gagasan dasar negara dalam sidang BPUPKI adalah ...',
      options: [
        'Muhammad Yamin',
        'Soepomo',
        'A.A. Maramis',
        'Mohammad Hatta'
      ],
      correctIndex: 1,
      explanation: 'Soepomo menyampaikan usulan dasar negara pada tanggal 31 Mei 1945 dalam sidang BPUPKI.',
      illustrationType: 'soepomo-unity'
    },
    {
      id: 18,
      chapterId: 1,
      question: 'Lima gagasan dasar negara yang disampaikan oleh Soepomo meliputi ...',
      options: [
        'Peri Kebangsaan, Peri Kemanusiaan, Peri Ketuhanan, Peri Kerakyatan, Kesejahteraan Rakyat',
        'Ketuhanan yang Maha Esa, Kemanusiaan, Persatuan, Kerakyatan, Keadilan sosial',
        'Persatuan, Kekeluargaan, Keseimbangan lahir dan batin, Musyawarah, dan Keadilan rakyat',
        'Nasionalisme, Patriotisme, Gotong Royong, Berakhlak Mulia, dan Musyawarah'
      ],
      correctIndex: 2,
      explanation: 'Usulan Soepomo pada 31 Mei 1945 adalah: (1) Persatuan, (2) Kekeluargaan, (3) Keseimbangan lahir dan batin, (4) Musyawarah, dan (5) Keadilan rakyat.',
      illustrationType: 'soepomo-unity'
    },
    {
      id: 19,
      chapterId: 1,
      question: 'Dalam gagasan dasar negara Soepomo tanggal 31 Mei 1945, urutan pertama dan kedua adalah ...',
      options: [
        'Persatuan dan Kekeluargaan',
        'Peri Kebangsaan dan Peri Ketuhanan',
        'Beriman dan Berakhlak Mulia',
        'Nasionalisme dan Patriotisme'
      ],
      correctIndex: 0,
      explanation: 'Dua butir pertama usulan Soepomo adalah (1) Persatuan dan (2) Kekeluargaan.',
      illustrationType: 'soepomo-unity'
    },
    {
      id: 20,
      chapterId: 1,
      question: 'Gagasan "Keseimbangan lahir dan batin" serta "Keadilan rakyat" disampaikan pada 31 Mei 1945 oleh ...',
      options: [
        'Soepomo',
        'Muhammad Yamin',
        'Agus Salim',
        'Abikusno Tjokrosujoso'
      ],
      correctIndex: 0,
      explanation: 'Keseimbangan lahir dan batin (poin ke-3) dan Keadilan rakyat (poin ke-5) merupakan gagasan Soepomo pada 31 Mei 1945.',
      illustrationType: 'soepomo-unity'
    },
    {
      id: 21,
      chapterId: 1,
      question: 'Ir. Soekarno menyampaikan pidato usulan dasar negara Pancasila pada tanggal ...',
      options: [
        '29 Mei 1945',
        '31 Mei 1945',
        '22 Juni 1945',
        '1 Juni 1945'
      ],
      correctIndex: 3,
      explanation: 'Ir. Soekarno menyampaikan gagasan dasar negara pada tanggal 1 Juni 1945, yang kemudian dikenang sebagai Hari Lahir Pancasila.',
      illustrationType: 'soekarno-june1'
    },
    {
      id: 22,
      chapterId: 1,
      question: 'Urutan tanggal penyampaian usulan dasar negara dari M. Yamin, Soepomo, hingga Ir. Soekarno yang benar adalah ...',
      options: [
        '29 Mei 1945, 31 Mei 1945, dan 1 Juni 1945',
        '1 Juni 1945, 31 Mei 1945, dan 29 Mei 1945',
        '22 Juni 1945, 17 Agustus 1945, dan 18 Agustus 1945',
        '31 Mei 1945, 29 Mei 1945, dan 22 Juni 1945'
      ],
      correctIndex: 0,
      explanation: 'M. Yamin menyampaikan usulan pada 29 Mei 1945, disusul Soepomo pada 31 Mei 1945, dan Ir. Soekarno pada 1 Juni 1945.',
      illustrationType: 'calendar-mei'
    },
    {
      id: 23,
      chapterId: 1,
      question: 'Perbedaan utama antara usulan lisan M. Yamin dan usulan Soepomo adalah ...',
      options: [
        'M. Yamin mengusulkan "Peri ...", sedangkan Soepomo mengusulkan Persatuan, Kekeluargaan, dan Keseimbangan lahir batin',
        'M. Yamin hanya mengusulkan 2 sila, sedangkan Soepomo mengusulkan 10 sila',
        'M. Yamin berpidato di bulan Agustus, sedangkan Soepomo di bulan Desember',
        'Usulan M. Yamin tentang olahraga, sedangkan Soepomo tentang kesenian'
      ],
      correctIndex: 0,
      explanation: 'Usulan lisan M. Yamin diawali kata "Peri" (Peri Kebangsaan, Peri Kemanusiaan, dll.), sedangkan Soepomo mengusulkan Persatuan, Kekeluargaan, Keseimbangan lahir dan batin, Musyawarah, dan Keadilan rakyat.',
      illustrationType: 'scroll-tertulis'
    },
    {
      id: 24,
      chapterId: 1,
      question: 'Tokoh yang termasuk anggota Panitia Sembilan sekaligus pengusul rumusan dasar negara pada 29 Mei dan 1 Juni 1945 adalah ...',
      options: [
        'Muhammad Yamin dan Ir. Soekarno',
        'Soepomo dan Ki Hajar Dewantara',
        'Jenderal Sudirman dan Moh. Hatta',
        'Agus Salim dan Soepomo'
      ],
      correctIndex: 0,
      explanation: 'Muhammad Yamin (29 Mei 1945) dan Ir. Soekarno (1 Juni 1945) juga tergabung dalam Panitia Sembilan.',
      illustrationType: 'soekarno-june1'
    },

    // ==================== BAB 2: PIAGAM JAKARTA & PENGESAHAN (25-48) ====================
    {
      id: 25,
      chapterId: 2,
      question: 'Naskah Piagam Jakarta yang memuat rumusan awal Pancasila dirumuskan pada tanggal ...',
      options: [
        '22 Juni 1945',
        '1 Juni 1945',
        '17 Agustus 1945',
        '18 Agustus 1945'
      ],
      correctIndex: 0,
      explanation: 'Naskah Piagam Jakarta disusun pada tanggal 22 Juni 1945.',
      illustrationType: 'piagam-jakarta'
    },
    {
      id: 26,
      chapterId: 2,
      question: 'Pada naskah Piagam Jakarta tanggal 22 Juni 1945, bunyi sila pertama awalnya adalah ...',
      options: [
        'Ketuhanan yang Maha Esa',
        'Ketuhanan dengan kewajiban menjalankan syariat Islam bagi pemeluk-pemeluknya',
        'Ketuhanan yang Berkebudayaan bagi seluruh bangsa Indonesia',
        'Ketuhanan dan Kemanusiaan yang adil dan beradab'
      ],
      correctIndex: 1,
      explanation: 'Dalam naskah Piagam Jakarta (22 Juni 1945), sila ke-1 awalnya berbunyi "Ketuhanan dengan kewajiban menjalankan syariat Islam bagi pemeluk-pemeluknya".',
      illustrationType: 'piagam-jakarta'
    },
    {
      id: 27,
      chapterId: 2,
      question: 'Dalam naskah Piagam Jakarta tanggal 22 Juni 1945, sila kedua berbunyi ...',
      options: [
        'Kemanusiaan yang adil dan beradab',
        'Persatuan Indonesia',
        'Peri Kemanusiaan',
        'Keadilan rakyat'
      ],
      correctIndex: 0,
      explanation: 'Sila kedua hingga kelima dalam Piagam Jakarta berbunyi sama dengan Pancasila saat ini, yaitu sila ke-2 "Kemanusiaan yang adil dan beradab".',
      illustrationType: 'piagam-jakarta'
    },
    {
      id: 28,
      chapterId: 2,
      question: 'Siapakah yang menyatakan keberatan terhadap kalimat pada sila pertama dalam Piagam Jakarta demi persatuan bangsa?',
      options: [
        'Seluruh anggota sidang BPUPKI dari Jawa Barat',
        'Para pedagang dari luar negeri',
        'Beberapa tokoh perwakilan dari Indonesia Timur',
        'Para pelajar sekolah dasar di Jakarta'
      ],
      correctIndex: 2,
      explanation: 'Beberapa tokoh perwakilan dari Indonesia Timur menyatakan keberatan terhadap sila pertama dalam Piagam Jakarta agar seluruh pemeluk agama merasa bersatu.',
      illustrationType: 'nusantara-east'
    },
    {
      id: 29,
      chapterId: 2,
      question: 'Sila dalam Piagam Jakarta yang mendapat masukan dan keberatan dari tokoh Indonesia Timur adalah ...',
      options: [
        'Sila pertama',
        'Sila kedua',
        'Sila ketiga',
        'Sila kelima'
      ],
      correctIndex: 0,
      explanation: 'Tokoh perwakilan dari Indonesia Timur menyampaikan keberatan khusus pada rumusan sila pertama dalam Piagam Jakarta.',
      illustrationType: 'nusantara-east'
    },
    {
      id: 30,
      chapterId: 2,
      question: 'Demi menjaga persatuan dan kesatuan bangsa, sila pertama Pancasila akhirnya diubah menjadi ...',
      options: [
        'Persatuan seluruh rakyat Indonesia',
        'Peri Ketuhanan yang berkebudayaan',
        'Keadilan sosial bagi seluruh rakyat Indonesia',
        'Ketuhanan yang Maha Esa'
      ],
      correctIndex: 3,
      explanation: 'Untuk menjaga persatuan seluruh rakyat Indonesia, sila pertama disepakati diubah menjadi "Ketuhanan yang Maha Esa".',
      illustrationType: 'garuda-shield'
    },
    {
      id: 31,
      chapterId: 2,
      question: 'Sikap para pendiri bangsa saat menerima keberatan dari tokoh Indonesia Timur menunjukkan nilai ...',
      options: [
        'Mengutamakan persatuan dan rela berkorban demi keutuhan bangsa',
        'Memaksakan pendapat kelompok sendiri tanpa berdiskusi',
        'Mengabaikan saran dari daerah lain di Indonesia',
        'Menunda kemerdekaan Indonesia selama beberapa tahun'
      ],
      correctIndex: 0,
      explanation: 'Makna dari proses perumusan Pancasila adalah pengorbanan, musyawarah, dan menjaga persatuan bangsa.',
      illustrationType: 'nusantara-east'
    },
    {
      id: 32,
      chapterId: 2,
      question: 'Pancasila resmi ditetapkan sebagai dasar negara Indonesia pada tanggal ...',
      options: [
        '18 Agustus 1945',
        '22 Juni 1945',
        '29 Mei 1945',
        '17 Agustus 1945'
      ],
      correctIndex: 0,
      explanation: 'Pancasila ditetapkan secara resmi sebagai dasar negara Indonesia pada tanggal 18 Agustus 1945.',
      illustrationType: 'ppki-uud'
    },
    {
      id: 33,
      chapterId: 2,
      question: 'Lembaga yang mengesahkan Pancasila sebagai dasar negara bersama UUD 1945 adalah ...',
      options: [
        'BPUPKI',
        'PPKI',
        'Panitia Kecil',
        'Komite Olahraga'
      ],
      correctIndex: 1,
      explanation: 'Pancasila ditetapkan sebagai dasar negara oleh PPKI pada sidang pengesahan UUD 1945 tanggal 18 Agustus 1945.',
      illustrationType: 'ppki-uud'
    },
    {
      id: 34,
      chapterId: 2,
      question: 'Sidang PPKI pada tanggal 18 Agustus 1945 dilaksanakan untuk mengesahkan ...',
      options: [
        'UUD 1945',
        'Peraturan tata tertib kelas',
        'Lagu-lagu daerah',
        'Jadwal kerja bakti desa'
      ],
      correctIndex: 0,
      explanation: 'Pada tanggal 18 Agustus 1945, PPKI mengadakan sidang pengesahan UUD 1945 sekaligus menetapkan Pancasila sebagai dasar negara.',
      illustrationType: 'ppki-uud'
    },
    {
      id: 35,
      chapterId: 2,
      question: 'Rumusan resmi Pancasila sebagai dasar negara tercantum dalam Pembukaan UUD 1945 pada ...',
      options: [
        'Alinea pertama',
        'Alinea kedua',
        'Alinea keempat',
        'Alinea ketiga'
      ],
      correctIndex: 2,
      explanation: 'Rumusan Pancasila sebagai dasar negara yang sah tercantum pada alinea keempat Pembukaan UUD 1945.',
      illustrationType: 'ppki-uud'
    },
    {
      id: 36,
      chapterId: 2,
      question: 'Tanggal yang diperingati sebagai Hari Lahir Pancasila setiap tahun adalah ...',
      options: [
        '29 Mei',
        '22 Juni',
        '18 Agustus',
        '1 Juni'
      ],
      correctIndex: 3,
      explanation: 'Tanggal 1 Juni ditetapkan sebagai Hari Lahir Pancasila untuk mengenang pidato Ir. Soekarno pada 1 Juni 1945.',
      illustrationType: 'soekarno-june1'
    },
    {
      id: 37,
      chapterId: 2,
      question: 'Selain sebagai pedoman hidup bangsa, Pancasila juga ditetapkan sebagai ...',
      options: [
        'Dasar Negara Indonesia',
        'Peraturan lalu lintas kota',
        'Buku cerita rakyat Nusantara',
        'Daftar upacara sekolah'
      ],
      correctIndex: 0,
      explanation: 'Pancasila ditetapkan sebagai Dasar Negara Indonesia pada alinea keempat Pembukaan UUD 1945.',
      illustrationType: 'garuda-shield'
    },
    {
      id: 38,
      chapterId: 2,
      question: 'Dalam rumusan resmi Pancasila di Pembukaan UUD 1945, sila ketiga berbunyi ...',
      options: [
        'Persatuan Indonesia',
        'Ketuhanan yang Maha Esa',
        'Kemanusiaan yang adil dan beradab',
        'Keadilan sosial bagi seluruh rakyat Indonesia'
      ],
      correctIndex: 0,
      explanation: 'Urutan sila ke-3 Pancasila adalah "Persatuan Indonesia".',
      illustrationType: 'garuda-shield'
    },
    {
      id: 39,
      chapterId: 2,
      question: 'Bunyi sila keempat Pancasila dalam alinea keempat Pembukaan UUD 1945 adalah ...',
      options: [
        'Kerakyatan yang dipimpin oleh hikmat kebijaksanaan dalam permusyawaratan perwakilan',
        'Keadilan sosial bagi seluruh rakyat Indonesia',
        'Ketuhanan yang Maha Esa',
        'Kemanusiaan yang adil dan beradab'
      ],
      correctIndex: 0,
      explanation: 'Sila keempat berbunyi "Kerakyatan yang dipimpin oleh hikmat kebijaksanaan dalam permusyawaratan perwakilan".',
      illustrationType: 'garuda-shield'
    },
    {
      id: 40,
      chapterId: 2,
      question: 'Bunyi sila kelima dalam rumusan Pancasila sebagai dasar negara adalah ...',
      options: [
        'Keadilan sosial bagi seluruh rakyat Indonesia',
        'Kesejahteraan rakyat di seluruh desa',
        'Persatuan Indonesia dan kekeluargaan',
        'Keseimbangan lahir dan batin'
      ],
      correctIndex: 0,
      explanation: 'Sila kelima berbunyi "Keadilan sosial bagi seluruh rakyat Indonesia".',
      illustrationType: 'garuda-shield'
    },
    {
      id: 41,
      chapterId: 2,
      question: 'Urutan peristiwa sejarah lahirnya Pancasila hingga pengesahannya yang benar adalah ...',
      options: [
        'Hari Lahir Pancasila (1 Juni) → Piagam Jakarta (22 Juni) → Pengesahan UUD 1945 (18 Agustus 1945)',
        'Piagam Jakarta (22 Juni) → Pengesahan UUD 1945 (18 Agustus) → Hari Lahir Pancasila (1 Juni)',
        'Pengesahan UUD 1945 (18 Agustus) → Hari Lahir Pancasila (1 Juni) → Piagam Jakarta (22 Juni)',
        'Hari Lahir Pancasila (1 Juni) → Pengesahan UUD 1945 (18 Agustus) → Piagam Jakarta (22 Juni)'
      ],
      correctIndex: 0,
      explanation: 'Urutan waktunya adalah 1 Juni 1945 (Hari Lahir Pancasila), 22 Juni 1945 (Piagam Jakarta), dan 18 Agustus 1945 (Pengesahan oleh PPKI).',
      illustrationType: 'calendar-mei'
    },
    {
      id: 42,
      chapterId: 2,
      question: 'Perubahan kalimat pada sila pertama dari Piagam Jakarta menjadi "Ketuhanan yang Maha Esa" terjadi sebelum pengesahan pada tanggal ...',
      options: [
        '18 Agustus 1945',
        '29 Mei 1945',
        '31 Mei 1945',
        '1 Juni 1945'
      ],
      correctIndex: 0,
      explanation: 'Perubahan sila pertama disepakati sebelum Pancasila disahkan secara resmi oleh PPKI pada tanggal 18 Agustus 1945.',
      illustrationType: 'ppki-uud'
    },
    {
      id: 43,
      chapterId: 2,
      question: 'Di antara sila ke-1 sampai ke-5 dalam Piagam Jakarta, sila berapakah yang mengalami perubahan saat pengesahan 18 Agustus 1945?',
      options: [
        'Hanya sila ke-1',
        'Sila ke-2 dan ke-3',
        'Sila ke-4 dan ke-5',
        'Seluruh sila dari ke-1 sampai ke-5'
      ],
      correctIndex: 0,
      explanation: 'Hanya sila pertama yang berubah menjadi "Ketuhanan yang Maha Esa", sedangkan sila ke-2 sampai ke-5 tetap sama.',
      illustrationType: 'piagam-jakarta'
    },
    {
      id: 44,
      chapterId: 2,
      question: 'Dalam Naskah Piagam Jakarta, sila ketiga, keempat, dan kelima secara berurutan adalah ...',
      options: [
        'Persatuan Indonesia, Kerakyatan..., dan Keadilan sosial bagi seluruh rakyat Indonesia',
        'Peri Kebangsaan, Peri Kerakyatan, dan Kesejahteraan Rakyat',
        'Kekeluargaan, Musyawarah, dan Keadilan rakyat',
        'Nasionalisme, Patriotisme, dan Gotong Royong'
      ],
      correctIndex: 0,
      explanation: 'Sila ke-3, ke-4, dan ke-5 dalam Piagam Jakarta sudah berbunyi Persatuan Indonesia, Kerakyatan..., dan Keadilan sosial bagi seluruh rakyat Indonesia.',
      illustrationType: 'piagam-jakarta'
    },
    {
      id: 45,
      chapterId: 2,
      question: 'Mengapa rumusan sila pertama Piagam Jakarta diubah menjadi "Ketuhanan yang Maha Esa"?',
      options: [
        'Karena tokoh dari Indonesia Timur keberatan dan demi menjaga persatuan bangsa Indonesia yang majemuk',
        'Karena kertas naskah Piagam Jakarta hilang saat sidang',
        'Karena jumlah kata pada sila pertama terlalu sedikit',
        'Karena tidak ada yang mau membacanya di sidang PPKI'
      ],
      correctIndex: 0,
      explanation: 'Perubahan dilakukan untuk menanggapi keberatan tokoh perwakilan Indonesia Timur agar seluruh rakyat Indonesia merasa dipersatukan.',
      illustrationType: 'nusantara-east'
    },
    {
      id: 46,
      chapterId: 2,
      question: 'Naskah hukum tertinggi negara yang pada pembukaannya memuat rumusan resmi Pancasila adalah ...',
      options: [
        'UUD 1945',
        'Buku Pelajaran IPA',
        'Peraturan Lalu Lintas Jalan',
        'Kamus Besar Bahasa Indonesia'
      ],
      correctIndex: 0,
      explanation: 'Rumusan resmi Pancasila sebagai dasar negara tercantum dalam Pembukaan UUD 1945 alinea keempat.',
      illustrationType: 'ppki-uud'
    },
    {
      id: 47,
      chapterId: 2,
      question: 'Tanggal 1 Juni selalu diperingati bangsa Indonesia sebagai ...',
      options: [
        'Hari Lahir Pancasila',
        'Hari Sumpah Pemuda',
        'Hari Pahlawan Nasional',
        'Hari Kemerdekaan RI'
      ],
      correctIndex: 0,
      explanation: 'Sesuai materi Unit 1 Pancasila, tanggal 1 Juni ditetapkan sebagai Hari Lahir Pancasila.',
      illustrationType: 'soekarno-june1'
    },
    {
      id: 48,
      chapterId: 2,
      question: 'Pelajaran berharga (makna) yang dapat kita teladani dari proses perumusan Pancasila hingga 18 Agustus 1945 adalah ...',
      options: [
        'Semangat persatuan, pengorbanan, dan musyawarah demi kepentingan bangsa',
        'Sikap keras kepala mempertahankan keinginan pribadi',
        'Sikap tidak peduli terhadap pendapat teman dari daerah lain',
        'Kebiasaan menyelesaikan masalah dengan bertengkar'
      ],
      correctIndex: 0,
      explanation: 'Proses perumusan Pancasila mengajarkan pengorbanan, persatuan, dan musyawarah mufakat dari para pendiri bangsa.',
      illustrationType: 'garuda-shield'
    },

    // ==================== BAB 3: NILAI KETELADANAN PANCASILA (49-72) ====================
    {
      id: 49,
      chapterId: 3,
      question: 'Berikut ini yang termasuk 6 nilai keteladanan para tokoh perumus Pancasila adalah ...',
      options: [
        'Beriman & bertakwa, berakhlak mulia, nasionalisme, patriotisme, gotong royong, dan musyawarah mufakat',
        'Sombong, egois, malas belajar, dan suka memaksakan kehendak',
        'Menang sendiri, tidak mau membantu teman, dan melanggar aturan',
        'Bekerja sendiri tanpa mau mendengar pendapat orang lain'
      ],
      correctIndex: 0,
      explanation: 'Keenam nilai keteladanan para tokoh perumus Pancasila adalah beriman dan bertakwa kepada Tuhan YME, berakhlak mulia, nasionalisme, patriotisme, gotong royong, dan musyawarah mufakat.',
      illustrationType: 'garuda-shield'
    },
    {
      id: 50,
      chapterId: 3,
      question: 'Contoh sikap beriman dan bertakwa kepada Tuhan Yang Maha Esa adalah ...',
      options: [
        'Membeli produk luar negeri agar terlihat keren',
        'Melaksanakan perintah-Nya, menjauhi larangan-Nya, dan beribadah sesuai agama masing-masing',
        'Hanya bermain game sepanjang hari tanpa berdoa',
        'Menolak bekerja kelompok bersama teman di kelas'
      ],
      correctIndex: 1,
      explanation: 'Beriman dan bertakwa kepada Tuhan YME diwujudkan dengan melaksanakan perintah-Nya, menjauhi larangan-Nya, serta beribadah sesuai agama masing-masing.',
      illustrationType: 'iman-ibadah'
    },
    {
      id: 51,
      chapterId: 3,
      question: 'Dimas selalu berdoa sebelum belajar dan rajin beribadah sesuai agamanya tanpa mengganggu teman yang berbeda agama. Sikap Dimas mencerminkan nilai ...',
      options: [
        'Beriman dan bertakwa kepada Tuhan YME',
        'Gotong royong',
        'Nasionalisme',
        'Patriotisme'
      ],
      correctIndex: 0,
      explanation: 'Beribadah sesuai agama masing-masing dan melaksanakan perintah Tuhan adalah contoh beriman dan bertakwa kepada Tuhan YME.',
      illustrationType: 'iman-ibadah'
    },
    {
      id: 52,
      chapterId: 3,
      question: 'Manakah tindakan yang sesuai dengan sikap menjauhi larangan Tuhan YME?',
      options: [
        'Tidak mencontek saat ulangan dan selalu berkata jujur',
        'Mengambil alat tulis teman tanpa izin',
        'Berbohong kepada orang tua agar boleh bermain',
        'Mengejek teman yang sedang kesusahan'
      ],
      correctIndex: 0,
      explanation: 'Menjauhi larangan Tuhan YME berarti tidak melakukan perbuatan buruk seperti berbohong atau mencontek.',
      illustrationType: 'iman-ibadah'
    },
    {
      id: 53,
      chapterId: 3,
      question: 'Rani selalu menghormati guru, menghargai pendapat teman, dan menolong teman yang jatuh di halaman sekolah. Sikap Rani mencerminkan nilai ...',
      options: [
        'Patriotisme',
        'Musyawarah mufakat',
        'Berakhlak mulia',
        'Cinta produk impor'
      ],
      correctIndex: 2,
      explanation: 'Menghormati orang lain, menghargai teman, dan menolong teman yang mengalami kesulitan adalah contoh sikap berakhlak mulia.',
      illustrationType: 'akhlak-teman'
    },
    {
      id: 54,
      chapterId: 3,
      question: 'Ketika ada teman baru di kelas yang kesulitan memahami soal matematika, sikap berakhlak mulia yang tepat adalah ...',
      options: [
        'Menolong teman tersebut dengan ramah dan sabar',
        'Menertawakannya bersama teman-teman lain',
        'Membiarkannya kebingungan sendirian',
        'Menyembunyikan buku catatan agar tidak ditiru'
      ],
      correctIndex: 0,
      explanation: 'Salah satu contoh berakhlak mulia adalah menolong teman yang mengalami kesulitan serta menghargai sesama.',
      illustrationType: 'akhlak-teman'
    },
    {
      id: 55,
      chapterId: 3,
      question: 'Berikut ini merupakan contoh perilaku berakhlak mulia, KECUALI ...',
      options: [
        'Menghormati orang lain',
        'Menghargai teman',
        'Menolong teman yang kesulitan',
        'Memotong pembicaraan orang tua dengan nada kasar'
      ],
      correctIndex: 3,
      explanation: 'Memotong pembicaraan dengan nada kasar tidak mencerminkan akhlak mulia; akhlak mulia adalah menghormati orang lain, menghargai, dan menolong teman.',
      illustrationType: 'akhlak-teman'
    },
    {
      id: 56,
      chapterId: 3,
      question: 'Arti dari sikap nasionalisme adalah ...',
      options: [
        'Sikap rela berkorban untuk kepentingan pribadi',
        'Sikap merundingkan suatu masalah di desa',
        'Sikap tolong-menolong membersihkan selokan',
        'Sikap cinta tanah air'
      ],
      correctIndex: 3,
      explanation: 'Nasionalisme adalah sikap cinta tanah air dan bangga menjadi warga negara Indonesia.',
      illustrationType: 'nasionalisme-flag'
    },
    {
      id: 57,
      chapterId: 3,
      question: 'Manakah kegiatan siswa kelas 5 SD yang mencerminkan sikap nasionalisme?',
      options: [
        'Bangga memakai produk dalam negeri, mengikuti upacara bendera, dan mempelajari budaya Indonesia',
        'Mengejek tarian daerah teman karena berasal dari suku berbeda',
        'Membolos saat upacara bendera hari Senin',
        'Membuang sampah sembarangan di halaman sekolah'
      ],
      correctIndex: 0,
      explanation: 'Contoh nasionalisme antara lain bangga menjadi warga negara Indonesia, memakai produk dalam negeri, melaksanakan upacara bendera, dan mempelajari budaya Indonesia.',
      illustrationType: 'nasionalisme-flag'
    },
    {
      id: 58,
      chapterId: 3,
      question: 'Lani lebih memilih membeli sepatu buatan pengrajin Indonesia daripada merek luar negeri. Tindakan Lani menunjukkan sikap ...',
      options: [
        'Nasionalisme dengan memakai produk dalam negeri',
        'Musyawarah mufakat',
        'Ketidakpedulian terhadap lingkungan',
        'Menghindari aturan sekolah'
      ],
      correctIndex: 0,
      explanation: 'Memakai produk dalam negeri merupakan salah satu wujud nyata sikap nasionalisme atau cinta tanah air.',
      illustrationType: 'nasionalisme-flag'
    },
    {
      id: 59,
      chapterId: 3,
      question: 'Mengikuti upacara bendera setiap hari Senin dengan khidmat serta mempelajari tarian dan lagu daerah merupakan contoh sikap ...',
      options: [
        'Nasionalisme',
        'Individualisme',
        'Acuh tak acuh',
        'Persaingan tidak sehat'
      ],
      correctIndex: 0,
      explanation: 'Melaksanakan upacara bendera dan mempelajari budaya Indonesia adalah contoh sikap nasionalisme.',
      illustrationType: 'nasionalisme-flag'
    },
    {
      id: 60,
      chapterId: 3,
      question: 'Sikap yang berarti rela berkorban untuk bangsa dan negara disebut ...',
      options: [
        'Patriotisme',
        'Berakhlak mulia',
        'Kebiasaan',
        'Kesopanan'
      ],
      correctIndex: 0,
      explanation: 'Dalam materi Nilai Keteladanan Pancasila, patriotisme diartikan sebagai sikap rela berkorban.',
      illustrationType: 'patriotisme-heart'
    },
    {
      id: 61,
      chapterId: 3,
      question: 'Patriotisme adalah sikap rela berkorban. Contoh penerapannya dalam kehidupan sehari-hari adalah ...',
      options: [
        'Mengutamakan keinginan pribadi di atas kepentingan kelas',
        'Mendahulukan kepentingan bersama di atas kepentingan pribadi atau kelompok serta menjaga persatuan',
        'Menghindari tugas piket agar bisa pulang lebih cepat',
        'Membuat keributan saat teman sedang berdiskusi'
      ],
      correctIndex: 1,
      explanation: 'Contoh sikap patriotisme adalah mendahulukan kepentingan bersama di atas kepentingan pribadi/kelompok, menegakkan hukum dan kebenaran, serta menjaga persatuan dan kesatuan.',
      illustrationType: 'patriotisme-heart'
    },
    {
      id: 62,
      chapterId: 3,
      question: 'Edo membatalkan rencana bermain demi membantu menjaga keamanan dan kebersihan acara 17 Agustus di kampungnya. Sikap Edo mencerminkan nilai ...',
      options: [
        'Patriotisme karena mendahulukan kepentingan bersama',
        'Keegoisan pribadi',
        'Menjauhi teman sebaya',
        'Malas belajar'
      ],
      correctIndex: 0,
      explanation: 'Mendahulukan kepentingan bersama di atas kepentingan pribadi atau kelompok merupakan contoh sikap patriotisme.',
      illustrationType: 'patriotisme-heart'
    },
    {
      id: 63,
      chapterId: 3,
      question: 'Manakah yang termasuk contoh sikap patriotisme menurut rangkuman materi Pancasila?',
      options: [
        'Menegakkan hukum dan kebenaran serta menjaga persatuan dan kesatuan',
        'Menuntut hadiah setelah menolong teman',
        'Meninggalkan kerja kelompok saat tugas belum selesai',
        'Mengutamakan kelompok sendiri dan mengabaikan kelompok lain'
      ],
      correctIndex: 0,
      explanation: 'Tiga contoh patriotisme dalam materi yaitu: mendahulukan kepentingan bersama, menegakkan hukum dan kebenaran, serta menjaga persatuan dan kesatuan.',
      illustrationType: 'patriotisme-heart'
    },
    {
      id: 64,
      chapterId: 3,
      question: 'Sikap tolong-menolong dan kerja sama antarsesama disebut ...',
      options: [
        'Gotong royong',
        'Nasionalisme',
        'Patriotisme',
        'Kesusilaan'
      ],
      correctIndex: 0,
      explanation: 'Gotong royong merupakan sikap tolong-menolong dan kerja sama antarsesama.',
      illustrationType: 'gotong-royong'
    },
    {
      id: 65,
      chapterId: 3,
      question: 'Warga kampung bekerja bakti membersihkan lingkungan dan membantu korban bencana alam. Sikap tersebut menunjukkan nilai ...',
      options: [
        'Nasionalisme',
        'Beribadah',
        'Gotong royong',
        'Persaingan'
      ],
      correctIndex: 2,
      explanation: 'Gotong royong merupakan sikap tolong-menolong dan kerja sama antarsesama, seperti kerja bakti di masyarakat dan memberi bantuan saat bencana alam.',
      illustrationType: 'gotong-royong'
    },
    {
      id: 66,
      chapterId: 3,
      question: 'Contoh penerapan nilai gotong royong di lingkungan sekolah adalah ...',
      options: [
        'Melakukan kerja kelompok membersihkan kelas dan membuat prakarya bersama',
        'Mengerjakan tugas piket hanya jika dilihat guru',
        'Menyuruh satu anak saja mengerjakan seluruh tugas kelompok',
        'Bermain sendiri saat jam istirahat'
      ],
      correctIndex: 0,
      explanation: 'Kerja kelompok di sekolah, mengikuti kerja bakti di masyarakat, dan memberi bantuan saat bencana alam adalah contoh gotong royong.',
      illustrationType: 'gotong-royong'
    },
    {
      id: 67,
      chapterId: 3,
      question: 'Ketika terjadi bencana banjir di daerah tetangga, warga mengumpulkan pakaian layak pakai dan makanan. Perilaku tersebut menerapkan nilai ...',
      options: [
        'Gotong royong',
        'Musyawarah desa',
        'Upacara bendera',
        'Ketertiban lalu lintas'
      ],
      correctIndex: 0,
      explanation: 'Memberi bantuan saat terjadi bencana alam merupakan contoh nyata sikap gotong royong.',
      illustrationType: 'gotong-royong'
    },
    {
      id: 68,
      chapterId: 3,
      question: 'Kegiatan merundingkan suatu hal secara bersama-sama untuk mencapai kesepakatan bersama disebut ...',
      options: [
        'Musyawarah mufakat',
        'Gotong royong',
        'Nasionalisme',
        'Patriotisme'
      ],
      correctIndex: 0,
      explanation: 'Musyawarah mufakat adalah kegiatan merundingkan hal secara bersama-sama untuk mencapai kesepakatan bersama.',
      illustrationType: 'musyawarah-circle'
    },
    {
      id: 69,
      chapterId: 3,
      question: 'Siswa kelas 5 berdiskusi bersama untuk menentukan tujuan wisata sekolah agar disetujui semua anak. Kegiatan ini menerapkan nilai ...',
      options: [
        'Rela berkorban',
        'Memaksakan pendapat',
        'Menghindari aturan',
        'Musyawarah mufakat'
      ],
      correctIndex: 3,
      explanation: 'Berdiskusi menentukan tujuan wisata merupakan salah satu contoh nyata musyawarah mufakat.',
      illustrationType: 'musyawarah-circle'
    },
    {
      id: 70,
      chapterId: 3,
      question: 'Contoh kegiatan musyawarah mufakat di lingkungan tempat tinggal adalah ...',
      options: [
        'Musyawarah desa untuk membahas kegiatan warga',
        'Beribadah di tempat ibadah masing-masing',
        'Memakai produk buatan dalam negeri',
        'Makan menggunakan tangan kanan'
      ],
      correctIndex: 0,
      explanation: 'Contoh musyawarah mufakat dalam materi meliputi berdiskusi menyelesaikan tugas kelompok, musyawarah desa, dan berdiskusi menentukan tujuan wisata.',
      illustrationType: 'musyawarah-circle'
    },
    {
      id: 71,
      chapterId: 3,
      question: 'Perbedaan antara nasionalisme dan patriotisme yang paling tepat adalah ...',
      options: [
        'Nasionalisme adalah sikap cinta tanah air, sedangkan patriotisme adalah sikap rela berkorban',
        'Nasionalisme hanya untuk orang dewasa, sedangkan patriotisme untuk anak-anak',
        'Nasionalisme berarti kerja bakti, sedangkan patriotisme berarti beribadah',
        'Nasionalisme dan patriotisme sama-sama melarang diskusi kelompok'
      ],
      correctIndex: 0,
      explanation: 'Dalam rangkuman nilai keteladanan Pancasila, nasionalisme berarti sikap cinta tanah air, sedangkan patriotisme adalah sikap rela berkorban.',
      illustrationType: 'patriotisme-heart'
    },
    {
      id: 72,
      chapterId: 3,
      question: 'Saat berdiskusi menyelesaikan tugas kelompok, ada perbedaan pendapat antara Beni dan Siti. Sikap yang paling sesuai dengan nilai musyawarah mufakat adalah ...',
      options: [
        'Saling mendengarkan dengan tenang lalu mencari kesepakatan terbaik bersama',
        'Mengakhiri diskusi dan pulang ke rumah masing-masing',
        'Memaksa semua anggota mengikuti satu pendapat saja tanpa alasan',
        'Mengejek usulan teman yang berbeda'
      ],
      correctIndex: 0,
      explanation: 'Musyawarah mufakat dilakukan dengan merundingkan bersama secara baik untuk mencapai kesepakatan bersama.',
      illustrationType: 'musyawarah-circle'
    },

    // ==================== BAB 4: PENGERTIAN, FUNGSI & CIRI NORMA (73-96) ====================
    {
      id: 73,
      chapterId: 4,
      question: 'Menurut Kamus Besar Bahasa Indonesia (KBBI), arti kata "norma" adalah ...',
      options: [
        'Aturan atau ketentuan yang mengikat warga kelompok atau warga komunitas',
        'Hadiah yang diberikan kepada siswa berprestasi di sekolah',
        'Daftar pelajaran yang dibagikan setiap awal semester',
        'Kegiatan perlombaan antarkelas setiap bulan Agustus'
      ],
      correctIndex: 0,
      explanation: 'Mengutip KBBI, norma adalah aturan atau ketentuan yang mengikat warga kelompok atau warga komunitas.',
      illustrationType: 'norma-book'
    },
    {
      id: 74,
      chapterId: 4,
      question: 'Dalam kehidupan bermasyarakat, norma berperan sebagai ...',
      options: [
        'Alat untuk membeda-bedakan status warga',
        'Seperangkat aturan sosial atau patokan perilaku manusia sebagai panduan hidup',
        'Larangan bagi anak-anak untuk berteman dengan tetangga',
        'Aturan yang hanya berlaku saat ada upacara saja'
      ],
      correctIndex: 1,
      explanation: 'Norma adalah seperangkat aturan sosial, patokan perilaku manusia, dan panduan hidup yang berlaku dalam kehidupan masyarakat.',
      illustrationType: 'norma-book'
    },
    {
      id: 75,
      chapterId: 4,
      question: 'Siapakah yang wajib menaati aturan atau norma di keluarga, komunitas, maupun negara?',
      options: [
        'Hanya ketua RT dan pejabat pemerintah',
        'Hanya anak-anak sekolah dasar',
        'Semua warga tanpa terkecuali',
        'Hanya orang dewasa yang sudah bekerja'
      ],
      correctIndex: 2,
      explanation: 'Semua warga, baik dalam keluarga, komunitas, maupun negara, wajib menaati aturan atau ketentuan norma tersebut.',
      illustrationType: 'norma-handshake'
    },
    {
      id: 76,
      chapterId: 4,
      question: 'Lingkungan tempat norma wajib ditaati oleh setiap warga meliputi ...',
      options: [
        'Keluarga, komunitas, dan negara',
        'Hanya di ruang kelas saat jam pelajaran',
        'Hanya di tempat wisata saja',
        'Hanya di jalan raya pada malam hari'
      ],
      correctIndex: 0,
      explanation: 'Dalam materi Pengertian Norma dijelaskan bahwa semua warga, baik dalam keluarga, komunitas, maupun negara wajib menaati aturan norma.',
      illustrationType: 'norma-handshake'
    },
    {
      id: 77,
      chapterId: 4,
      question: 'Salah satu fungsi utama norma bagi kehidupan masyarakat adalah ...',
      options: [
        'Membuat warga saling bermusuhan dan bersaing tidak sehat',
        'Membatasi warga agar tidak boleh berpendapat',
        'Menghapus semua kebiasaan baik di lingkungan rumah',
        'Memastikan terciptanya kehidupan masyarakat yang lebih aman dan tertib'
      ],
      correctIndex: 3,
      explanation: 'Fungsi pertama norma adalah memastikan terciptanya kehidupan masyarakat yang lebih aman dan tertib.',
      illustrationType: 'norma-shield-safe'
    },
    {
      id: 78,
      chapterId: 4,
      question: 'Bagaimana norma membantu menjaga keharmonisan antarwarga di suatu lingkungan?',
      options: [
        'Mencegah terjadinya benturan kepentingan antar masyarakat dan membantu mencapai kesepakatan bersama',
        'Membiarkan setiap orang bertindak sesuka hati tanpa batas',
        'Menyuruh warga tinggal menyendiri tanpa berinteraksi',
        'Menghilangkan kerja sama di lingkungan sekolah dan desa'
      ],
      correctIndex: 0,
      explanation: 'Norma berfungsi mencegah adanya benturan kepentingan antar masyarakat serta membantu mencapai tujuan atau kesepakatan bersama.',
      illustrationType: 'norma-handshake'
    },
    {
      id: 79,
      chapterId: 4,
      question: 'Fungsi norma dalam mengatur perbuatan masyarakat bertujuan agar perbuatan tersebut ...',
      options: [
        'Sesuai dengan nilai yang ada dan berlaku',
        'Selalu berbeda dengan kebiasaan warga sekitar',
        'Hanya menguntungkan satu orang tertentu',
        'Bebas dilakukan tanpa menghormati orang lain'
      ],
      correctIndex: 0,
      explanation: 'Norma berfungsi untuk mengatur perbuatan masyarakat agar sesuai dengan nilai yang ada dan berlaku.',
      illustrationType: 'norma-shield-safe'
    },
    {
      id: 80,
      chapterId: 4,
      question: 'Bagi seorang individu yang baru pindah ke lingkungan baru, norma berfungsi untuk ...',
      options: [
        'Menolak semua budaya yang ada di tempat baru',
        'Menjadi petunjuk hidup dan mendorong individu beradaptasi sesuai nilai yang berlaku',
        'Mengubah seluruh peraturan warga hanya demi keinginannya sendiri',
        'Menghindari perkenalan dengan tetangga sekitar'
      ],
      correctIndex: 1,
      explanation: 'Norma digunakan sebagai petunjuk/pedoman hidup dan mendorong individu beradaptasi dengan lingkungan masyarakat berdasarkan nilai-nilai yang berlaku.',
      illustrationType: 'norma-shield-safe'
    },
    {
      id: 81,
      chapterId: 4,
      question: 'Mengapa norma juga disebut sebagai "batasan" dalam kehidupan bermasyarakat?',
      options: [
        'Karena norma memberi batasan perilaku agar hal-hal yang merugikan tidak dilanggar',
        'Karena norma melarang orang keluar dari rumah',
        'Karena norma membatasi jumlah teman bermain di sekolah',
        'Karena norma mencegah siswa membaca buku'
      ],
      correctIndex: 0,
      explanation: 'Salah satu fungsi norma adalah adanya suatu batasan perilaku untuk tidak dilanggar demi ketertiban bersama.',
      illustrationType: 'norma-shield-safe'
    },
    {
      id: 82,
      chapterId: 4,
      question: 'Manakah yang BUKAN termasuk fungsi norma dalam kehidupan masyarakat?',
      options: [
        'Menciptakan kehidupan yang aman dan tertib',
        'Mencegah benturan kepentingan antar masyarakat',
        'Mendorong individu beradaptasi dengan lingkungan',
        'Menimbulkan pertengkaran agar warga terpecah belah'
      ],
      correctIndex: 3,
      explanation: 'Norma bertujuan menciptakan keamanan, ketertiban, dan kesepakatan, bukan menimbulkan pertengkaran.',
      illustrationType: 'norma-handshake'
    },
    {
      id: 83,
      chapterId: 4,
      question: 'Jika di sebuah lingkungan perumahan warga selalu mematuhi jam tenang malam hari agar tetangga bisa beristirahat, hal ini menunjukkan fungsi norma untuk ...',
      options: [
        'Mencegah benturan kepentingan antar masyarakat dan menjaga ketertiban',
        'Membuat warga tidak saling mengenal',
        'Menghapus seluruh kegiatan warga',
        'Mengurangi waktu belajar anak-anak'
      ],
      correctIndex: 0,
      explanation: 'Mematuhi jam tenang adalah penerapan fungsi norma untuk mencegah benturan kepentingan dan menciptakan suasana aman serta tertib.',
      illustrationType: 'norma-shield-safe'
    },
    {
      id: 84,
      chapterId: 4,
      question: 'Berikut ini yang termasuk ciri-ciri norma sosial adalah ...',
      options: [
        'Selalu tertulis di papan pengumuman dan dibuat tanpa kesepakatan',
        'Tidak memiliki sanksi apa pun jika dilanggar oleh warga',
        'Umumnya tidak tertulis, merupakan hasil kesepakatan, dibuat secara sadar, dan pelanggarnya mendapat sanksi',
        'Hanya berlaku untuk satu orang saja dan bersifat kaku selamanya'
      ],
      correctIndex: 2,
      explanation: 'Ciri-ciri norma antara lain: umumnya tidak tertulis, hasil kesepakatan, didukung dan ditaati masyarakat, dibuat secara sadar, serta melanggar mendapat sanksi.',
      illustrationType: 'norma-book'
    },
    {
      id: 85,
      chapterId: 4,
      question: 'Secara umum, bentuk sebagian besar norma sosial yang hidup di masyarakat adalah ...',
      options: [
        'Tidak tertulis',
        'Berbentuk komik bergambar',
        'Berupa lagu wajib',
        'Dicetak di uang logam'
      ],
      correctIndex: 0,
      explanation: 'Ciri pertama norma sosial adalah secara umumnya tidak tertulis (kecuali norma hukum yang tertulis).',
      illustrationType: 'norma-book'
    },
    {
      id: 86,
      chapterId: 4,
      question: 'Norma tidak muncul secara kebetulan, melainkan dibuat melalui ...',
      options: [
        'Kesepakatan dan dibuat secara sadar oleh masyarakat',
        'Paksaan dari satu orang yang paling kuat',
        'Undian berhadiah setiap akhir tahun',
        'Mimpi tidur di malam hari'
      ],
      correctIndex: 0,
      explanation: 'Ciri norma sosial antara lain merupakan hasil dari kesepakatan masyarakat dan dibuat secara sadar.',
      illustrationType: 'norma-handshake'
    },
    {
      id: 87,
      chapterId: 4,
      question: 'Siapakah pihak yang menjadi pendukung sekaligus menaati norma sosial di lingkungan?',
      options: [
        'Masyarakat itu sendiri',
        'Hanya petugas kebersihan',
        'Hanya wisatawan asing',
        'Hanya pengurus koperasi'
      ],
      correctIndex: 0,
      explanation: 'Salah satu ciri norma adalah masyarakat merupakan pendukung yang menaatinya.',
      illustrationType: 'norma-handshake'
    },
    {
      id: 88,
      chapterId: 4,
      question: 'Apa akibatnya apabila seseorang melanggar norma sosial yang berlaku di masyarakat?',
      options: [
        'Mendapatkan sanksi atau hukuman',
        'Mendapatkan piala penghargaan',
        'Diberikan nilai 100 oleh guru',
        'Diangkat menjadi pemimpin desa'
      ],
      correctIndex: 0,
      explanation: 'Salah satu ciri-ciri norma adalah orang yang melanggar norma sosial akan mendapatkan sanksi atau hukuman.',
      illustrationType: 'norma-shield-safe'
    },
    {
      id: 89,
      chapterId: 4,
      question: 'Mengapa norma sosial dikatakan dapat mengalami perubahan seiring waktu?',
      options: [
        'Karena norma tidak pernah dipatuhi oleh masyarakat',
        'Karena norma dibuat secara tidak sengaja tanpa tujuan',
        'Karena setiap hari semua aturan dihapus secara acak',
        'Karena norma sosial menyesuaikan diri dengan perubahan sosial di masyarakat'
      ],
      correctIndex: 3,
      explanation: 'Norma sosial menyesuaikan dengan perubahan sosial sehingga dapat dikatakan bahwa norma sosial dapat mengalami perubahan.',
      illustrationType: 'norma-change'
    },
    {
      id: 90,
      chapterId: 4,
      question: 'Dahulu warga berkirim kabar melalui surat kertas, kini banyak aturan sopan santun baru saat mengirim pesan di grup chat. Hal ini membuktikan ciri norma yaitu ...',
      options: [
        'Menyesuaikan dengan perubahan sosial dan dapat berubah',
        'Bersifat kaku dan tidak boleh berubah sama sekali',
        'Tidak berguna di zaman modern',
        'Hanya berlaku untuk orang zaman dahulu'
      ],
      correctIndex: 0,
      explanation: 'Aturan sopan santun di media digital menunjukkan bahwa norma sosial menyesuaikan dengan perubahan sosial di masyarakat.',
      illustrationType: 'norma-change'
    },
    {
      id: 91,
      chapterId: 4,
      question: 'Apa yang dimaksud dengan ciri norma "dibuat secara sadar"?',
      options: [
        'Norma dibuat dengan pemikiran dan tujuan yang jelas untuk kebaikan bersama',
        'Norma muncul tiba-tiba tanpa diketahui siapa pun',
        'Norma dibuat sambil bercanda saat bermain',
        'Norma tidak mempunyai tujuan yang jelas'
      ],
      correctIndex: 0,
      explanation: 'Norma dibuat secara sadar oleh masyarakat agar ada pedoman perilaku yang jelas demi ketertiban dan tujuan bersama.',
      illustrationType: 'norma-book'
    },
    {
      id: 92,
      chapterId: 4,
      question: 'Manakah pernyataan yang SALAH mengenai ciri-ciri norma?',
      options: [
        'Melanggar norma mendapat sanksi atau hukuman',
        'Merupakan hasil kesepakatan masyarakat',
        'Semua norma sosial tidak dapat mengalami perubahan sampai kapan pun',
        'Masyarakat menjadi pendukung yang menaatinya'
      ],
      correctIndex: 2,
      explanation: 'Norma sosial justru dapat mengalami perubahan karena menyesuaikan dengan perubahan sosial.',
      illustrationType: 'norma-change'
    },
    {
      id: 93,
      chapterId: 4,
      question: 'Bayangkan suatu masyarakat hidup tanpa norma sama sekali. Keadaan yang paling mungkin terjadi adalah ...',
      options: [
        'Terjadi kekacauan dan banyak benturan kepentingan antarwarga',
        'Kehidupan menjadi jauh lebih tertib dan teratur',
        'Semua warga otomatis selalu akur tanpa aturan',
        'Tidak ada lagi perbedaan pendapat di masyarakat'
      ],
      correctIndex: 0,
      explanation: 'Tanpa norma sebagai patokan perilaku dan pembatas, benturan kepentingan mudah terjadi dan ketertiban sulit terwujud.',
      illustrationType: 'norma-shield-safe'
    },
    {
      id: 94,
      chapterId: 4,
      question: 'Norma membantu masyarakat mencapai tujuan atau kesepakatan bersama. Contohnya di kelas adalah ...',
      options: [
        'Membuat aturan piket kelas agar ruang belajar selalu bersih dan nyaman',
        'Membiarkan sampah menumpuk di bawah meja',
        'Berebut masuk pintu kelas secara bersamaan tanpa antre',
        'Berbicara keras saat guru sedang menjelaskan'
      ],
      correctIndex: 0,
      explanation: 'Kesepakatan jadwal piket kelas membantu seluruh siswa mencapai tujuan bersama, yaitu kelas yang bersih dan nyaman.',
      illustrationType: 'norma-handshake'
    },
    {
      id: 95,
      chapterId: 4,
      question: 'Selain mengatur kelompok besar, norma juga berguna bagi individu sebagai ...',
      options: [
        'Petunjuk maupun pedoman untuk menjalani hidup di lingkungan masyarakat',
        'Alat untuk menyombongkan diri di depan teman',
        'Cara menghindari kewajiban di rumah',
        'Pengganti semua mata pelajaran di sekolah'
      ],
      correctIndex: 0,
      explanation: 'Norma digunakan sebagai petunjuk maupun pedoman yang dapat dipakai individu dalam menjalani hidup di lingkungan masyarakat.',
      illustrationType: 'norma-book'
    },
    {
      id: 96,
      chapterId: 4,
      question: 'Hubungan antara norma dan nilai yang berlaku di masyarakat adalah ...',
      options: [
        'Norma mengatur perbuatan masyarakat agar sesuai dengan nilai yang ada dan berlaku',
        'Norma selalu bertentangan dengan nilai kebaikan masyarakat',
        'Nilai dan norma tidak pernah saling berhubungan',
        'Norma bertujuan menghapus seluruh nilai budaya'
      ],
      correctIndex: 0,
      explanation: 'Salah satu fungsi norma adalah mengatur perbuatan masyarakat agar selaras dengan nilai yang ada dan berlaku.',
      illustrationType: 'norma-change'
    },

    // ==================== BAB 5: MACAM-MACAM NORMA (97-120) ====================
    {
      id: 97,
      chapterId: 5,
      question: 'Empat macam norma yang berlaku di kehidupan masyarakat Indonesia adalah ...',
      options: [
        'Norma Agama, Norma Kesopanan, Norma Kesusilaan, dan Norma Hukum',
        'Norma Olahraga, Norma Seni, Norma Musik, dan Norma Wisata',
        'Norma Sekolah, Norma Rumah, Norma Pasar, dan Norma Jalan',
        'Norma Tertulis, Norma Lisan, Norma Gambar, dan Norma Lagu'
      ],
      correctIndex: 0,
      explanation: 'Berdasarkan materi pelajaran, terdapat 4 macam norma yaitu Norma Agama, Norma Kesopanan, Norma Kesusilaan, dan Norma Hukum.',
      illustrationType: 'norma-book'
    },
    {
      id: 98,
      chapterId: 5,
      question: 'Norma Agama bersumber dari ... dan sanksi bagi pelanggarnya berupa ...',
      options: [
        'Hati nurani; rasa menyesal dan malu',
        'Kitab Suci; dosa',
        'Negara/penguasa; denda dan penjara',
        'Kebiasaan masyarakat; dicela dan dikucilkan'
      ],
      correctIndex: 1,
      explanation: 'Norma Agama bersumber dari Kitab Suci dan memiliki sanksi berupa dosa.',
      illustrationType: 'norma-agama'
    },
    {
      id: 99,
      chapterId: 5,
      question: 'Contoh perilaku sehari-hari yang mencerminkan pelaksanaan Norma Agama adalah ...',
      options: [
        'Memakai helm saat dibonceng naik sepeda motor',
        'Makan menggunakan tangan kanan di meja makan',
        'Rajin melaksanakan salat, puasa, dan beribadah sesuai agama masing-masing',
        'Mengetuk pintu sebelum masuk ke ruang guru'
      ],
      correctIndex: 2,
      explanation: 'Contoh penerapan Norma Agama dalam materi adalah salat, puasa, dan beribadah sesuai ajaran agama masing-masing.',
      illustrationType: 'norma-agama'
    },
    {
      id: 100,
      chapterId: 5,
      question: 'Sumber utama dari Norma Agama yang dipelajari pada tabel Macam-Macam Norma adalah ...',
      options: [
        'Kitab Suci',
        'Hati Nurani',
        'Tata kelakuan kebiasaan',
        'Negara atau Penguasa'
      ],
      correctIndex: 0,
      explanation: 'Pada tabel Macam-Macam Norma, Norma Agama bersumber dari Kitab Suci.',
      illustrationType: 'norma-agama'
    },
    {
      id: 101,
      chapterId: 5,
      question: 'Sanksi yang diterima seseorang apabila melanggar Norma Agama adalah ...',
      options: [
        'Dosa',
        'Denda uang tunai',
        'Dicemooh tetangga',
        'Penjara'
      ],
      correctIndex: 0,
      explanation: 'Sanksi bagi pelanggar Norma Agama adalah dosa.',
      illustrationType: 'norma-agama'
    },
    {
      id: 102,
      chapterId: 5,
      question: 'Norma yang bersumber dari tata kelakuan yang sudah menjadi kebiasaan dan sanksinya berupa dicemooh, dicela, atau dikucilkan adalah ...',
      options: [
        'Norma Hukum',
        'Norma Agama',
        'Norma Kesusilaan',
        'Norma Kesopanan'
      ],
      correctIndex: 3,
      explanation: 'Norma Kesopanan bersumber dari tata kelakuan yang sudah menjadi kebiasaan, dengan sanksi sosial berupa dicemooh, dicela, atau dikucilkan.',
      illustrationType: 'norma-kesopanan'
    },
    {
      id: 103,
      chapterId: 5,
      question: 'Budi makan menggunakan tangan kanan dan tidak pernah berkata kasar kepada siapa pun. Budi telah menerapkan ...',
      options: [
        'Norma Kesopanan',
        'Norma Hukum',
        'Norma Agama',
        'Norma Lalu Lintas'
      ],
      correctIndex: 0,
      explanation: 'Makan dengan tangan kanan dan tidak berkata kasar merupakan contoh perilaku yang sesuai dengan Norma Kesopanan.',
      illustrationType: 'norma-kesopanan'
    },
    {
      id: 104,
      chapterId: 5,
      question: 'Jika ada anak yang suka berkata kasar kepada teman atau orang yang lebih tua, sanksi menurut Norma Kesopanan adalah ...',
      options: [
        'Dicemooh, dicela, atau dikucilkan oleh masyarakat sekitar',
        'Dihukum penjara oleh polisi lalu lintas',
        'Harus membayar denda ke pengadilan',
        'Mendapat hadiah dari lingkungan'
      ],
      correctIndex: 0,
      explanation: 'Sanksi pelanggaran Norma Kesopanan adalah sanksi sosial dari lingkungan sekitar, yaitu dicemooh, dicela, dan dikucilkan.',
      illustrationType: 'norma-kesopanan'
    },
    {
      id: 105,
      chapterId: 5,
      question: 'Norma Kesopanan bersumber dari ...',
      options: [
        'Tata kelakuan yang sudah menjadi kebiasaan',
        'Kitab suci masing-masing agama',
        'Peraturan negara yang dibuat penguasa',
        'Suara hati nurani pribadi saja'
      ],
      correctIndex: 0,
      explanation: 'Sesuai tabel Macam-Macam Norma, sumber Norma Kesopanan adalah tata kelakuan yang sudah menjadi kebiasaan.',
      illustrationType: 'norma-kesopanan'
    },
    {
      id: 106,
      chapterId: 5,
      question: 'Saat bertamu ke rumah teman, Rudi mengetuk pintu, mengucapkan salam, dan duduk dengan rapi. Perilaku Rudi sesuai dengan ...',
      options: [
        'Norma Kesopanan',
        'Norma Hukum',
        'Sanksi denda',
        'Pelanggaran aturan'
      ],
      correctIndex: 0,
      explanation: 'Bersikap santun, tidak berkata kasar, dan menjaga tata krama pergaulan merupakan contoh Norma Kesopanan.',
      illustrationType: 'norma-kesopanan'
    },
    {
      id: 107,
      chapterId: 5,
      question: 'Norma Kesusilaan bersumber dari ... dan apabila dilanggar akan menimbulkan sanksi berupa ...',
      options: [
        'Kitab Suci; hukuman penjara',
        'Hati nurani; rasa menyesal, bersalah, dan malu',
        'Undang-undang negara; denda uang',
        'Peraturan kelas; tugas tambahan'
      ],
      correctIndex: 1,
      explanation: 'Norma Kesusilaan berasal dari hati nurani manusia. Jika dilanggar, pelakunya merasakan penyesalan, rasa bersalah, dan malu.',
      illustrationType: 'norma-kesusilaan'
    },
    {
      id: 108,
      chapterId: 5,
      question: 'Sinta menemukan dompet teman yang terjatuh lalu segera mengembalikannya dengan jujur. Perilaku Sinta sesuai dengan ...',
      options: [
        'Norma Adat saja',
        'Norma Kesopanan saja',
        'Norma Kesusilaan',
        'Norma Lalu Lintas'
      ],
      correctIndex: 2,
      explanation: 'Berkata jujur dan menolong orang lain adalah contoh penerapan Norma Kesusilaan yang bersumber dari hati nurani.',
      illustrationType: 'norma-kesusilaan'
    },
    {
      id: 109,
      chapterId: 5,
      question: 'Toni tidak sengaja memecahkan vas bunga milik temannya lalu berbohong. Malamnya ia tidak bisa tidur karena merasa sangat bersalah dan malu. Perasaan Toni adalah sanksi dari ...',
      options: [
        'Norma Kesusilaan',
        'Norma Hukum',
        'Norma Lalu Lintas',
        'Norma Olahraga'
      ],
      correctIndex: 0,
      explanation: 'Rasa menyesal, bersalah, dan malu dalam hati merupakan sanksi dari pelanggaran Norma Kesusilaan.',
      illustrationType: 'norma-kesusilaan'
    },
    {
      id: 110,
      chapterId: 5,
      question: 'Dua contoh perilaku Norma Kesusilaan yang tercantum pada tabel Macam-Macam Norma adalah ...',
      options: [
        'Berkata jujur dan menolong orang',
        'Salat dan puasa',
        'Makan dengan tangan kanan dan tidak berkata kasar',
        'Memakai helm ketika naik motor'
      ],
      correctIndex: 0,
      explanation: 'Pada tabel Macam-Macam Norma, contoh Norma Kesusilaan adalah berkata jujur dan menolong orang.',
      illustrationType: 'norma-kesusilaan'
    },
    {
      id: 111,
      chapterId: 5,
      question: 'Norma yang bersumber dari hati nurani manusia disebut ...',
      options: [
        'Norma Kesusilaan',
        'Norma Hukum',
        'Norma Agama',
        'Norma Kesopanan'
      ],
      correctIndex: 0,
      explanation: 'Norma Kesusilaan bersumber langsung dari hati nurani manusia.',
      illustrationType: 'norma-kesusilaan'
    },
    {
      id: 112,
      chapterId: 5,
      question: 'Norma yang bersumber dari negara atau penguasa, memiliki sanksi tegas seperti denda atau penjara, serta contohnya adalah memakai helm saat naik motor merupakan ...',
      options: [
        'Norma Kesopanan',
        'Norma Kesusilaan',
        'Norma Agama',
        'Norma Hukum'
      ],
      correctIndex: 3,
      explanation: 'Norma Hukum bersumber dari negara/penguasa dengan sanksi tegas (denda, penjara, hukuman mati), contohnya memakai helm ketika naik motor.',
      illustrationType: 'norma-hukum'
    },
    {
      id: 113,
      chapterId: 5,
      question: 'Sumber dari Norma Hukum adalah ...',
      options: [
        'Negara atau Penguasa',
        'Kitab Suci',
        'Hati Nurani',
        'Kebiasaan makan bersama'
      ],
      correctIndex: 0,
      explanation: 'Berdasarkan tabel Macam-Macam Norma, Norma Hukum bersumber dari Negara/Penguasa.',
      illustrationType: 'norma-hukum'
    },
    {
      id: 114,
      chapterId: 5,
      question: 'Sanksi paling tegas yang tercantum pada Norma Hukum antara lain adalah ...',
      options: [
        'Denda, penjara, dan hukuman mati',
        'Dicemooh dan dicela tetangga',
        'Merasa malu di depan cermin',
        'Ditegur pelan oleh teman sebangku'
      ],
      correctIndex: 0,
      explanation: 'Dalam tabel Macam-Macam Norma, sanksi Norma Hukum meliputi denda, penjara, dan hukuman mati.',
      illustrationType: 'norma-hukum'
    },
    {
      id: 115,
      chapterId: 5,
      question: 'Ayah selalu memakai helm berstandar SNI dan menyalakan lampu ketika membonceng Arka naik sepeda motor. Tindakan ayah menaati ...',
      options: [
        'Norma Hukum',
        'Norma Kesusilaan',
        'Norma Agama',
        'Norma Kesopanan'
      ],
      correctIndex: 0,
      explanation: 'Memakai helm ketika naik motor adalah contoh pelaksanaan Norma Hukum agar selamat dan tertib di jalan.',
      illustrationType: 'norma-hukum'
    },
    {
      id: 116,
      chapterId: 5,
      question: 'Perbedaan sanksi antara Norma Hukum dan Norma Kesopanan adalah ...',
      options: [
        'Norma Hukum bersanksi denda/penjara/hukuman mati, sedangkan Norma Kesopanan bersanksi dicemooh/dicela/dikucilkan',
        'Norma Hukum bersanksi dosa, sedangkan Norma Kesopanan bersanksi penjara',
        'Norma Hukum bersanksi rasa malu, sedangkan Norma Kesopanan bersanksi denda uang',
        'Keduanya sama-sama tidak memiliki sanksi apa pun'
      ],
      correctIndex: 0,
      explanation: 'Sanksi Norma Hukum bersifat tegas dari negara (denda, penjara, hukuman mati), sedangkan sanksi Norma Kesopanan berasal dari masyarakat (dicemooh, dicela, dikucilkan).',
      illustrationType: 'norma-hukum'
    },
    {
      id: 117,
      chapterId: 5,
      question: 'Norma manakah yang memiliki sanksi paling nyata dan memaksa dari negara seperti denda atau penjara?',
      options: [
        'Norma Hukum',
        'Norma Kesopanan',
        'Norma Kesusilaan',
        'Norma Kebiasaan'
      ],
      correctIndex: 0,
      explanation: 'Norma Hukum memiliki sanksi tegas dan memaksa dari negara berupa denda, penjara, hingga hukuman mati.',
      illustrationType: 'norma-hukum'
    },
    {
      id: 118,
      chapterId: 5,
      question: 'Manakah pasangan Norma dan Contohnya yang PALING TEPAT?',
      options: [
        'Norma Agama — Salat dan Puasa',
        'Norma Hukum — Makan dengan tangan kanan',
        'Norma Kesopanan — Memakai helm saat naik motor',
        'Norma Kesusilaan — Membayar denda lalu lintas'
      ],
      correctIndex: 0,
      explanation: 'Salat dan puasa merupakan contoh Norma Agama; makan tangan kanan adalah Norma Kesopanan; memakai helm adalah Norma Hukum.',
      illustrationType: 'norma-agama'
    },
    {
      id: 119,
      chapterId: 5,
      question: 'Manakah pasangan Norma dan Sumbernya yang TIDAK TEPAT?',
      options: [
        'Norma Agama — Kitab Suci',
        'Norma Kesopanan — Tata kelakuan yang sudah menjadi kebiasaan',
        'Norma Kesusilaan — Negara/Penguasa',
        'Norma Hukum — Negara/Penguasa'
      ],
      correctIndex: 2,
      explanation: 'Norma Kesusilaan bersumber dari Hati Nurani, bukan Negara/Penguasa.',
      illustrationType: 'norma-kesusilaan'
    },
    {
      id: 120,
      chapterId: 5,
      question: 'Suatu pagi Dika salat Subuh, lalu makan sarapan dengan tangan kanan, berkata jujur kepada ibu, dan memakai helm saat diantar ke sekolah. Dika telah melaksanakan ...',
      options: [
        'Keempat norma sekaligus (Agama, Kesopanan, Kesusilaan, dan Hukum)',
        'Hanya Norma Hukum saja',
        'Hanya Norma Kesopanan dan Agama',
        'Tidak ada norma yang dilaksanakan'
      ],
      correctIndex: 0,
      explanation: 'Salat Subuh = Norma Agama; makan dengan tangan kanan = Norma Kesopanan; berkata jujur = Norma Kesusilaan; memakai helm = Norma Hukum.',
      illustrationType: 'norma-book'
    }
  ];

  global.PancasilaQuiz.subjects.pkn = {
    id: 'pkn',
    tabLabel: '🇮🇩 Pendidikan Pancasila (PKN)',
    shortLabel: 'PKN Kelas 5',
    badgeText: '🇮🇩 PKN Kelas 5 SD',
    heroTitle: 'Petualangan Kuis Pendidikan Pancasila & Norma',
    heroDescription: 'Setiap sesi menyajikan <strong>40 soal acak</strong> dari bank <strong>120 soal bergambar</strong> (anti-ulang otomatis hingga 3 kali main penuh!) mencakup <strong>Sejarah Pancasila</strong>, <strong>Piagam Jakarta</strong>, <strong>Nilai Keteladanan</strong>, dan <strong>Macam-Macam Norma</strong>.',
    heroImage: 'assets/pkn/images/hero-banner.png',
    heroAlt: 'Ilustrasi siswa kelas 5 SD ceria belajar Pancasila',
    mascotTip: 'Soalnya diacak setiap kali main biar makin seru dan nggak bosan!',
    themeColor: '#FF5E62',
    accentColor: '#FFB347',
    softBg: '#FFF0F0',
    rankPrefix: 'Pancasila',
    chaptersData: chapters,
    questionsData: questions
  };
})(window);
