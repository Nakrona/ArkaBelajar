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
      image: 'assets/images/bab1-sejarah.png',
      summary: 'Membahas sidang BPUPKI 29 Mei – 1 Juni 1945, Panitia Sembilan, serta usulan M. Yamin, Soepomo, dan Ir. Soekarno.'
    },
    {
      id: 2,
      title: 'Piagam Jakarta & Pengesahan',
      subtitle: '22 Juni, 18 Agustus 1945 & Hari Lahir Pancasila',
      color: '#F77F00',
      accent: '#FCBF49',
      bgSoft: '#FFF6E5',
      image: 'assets/images/bab2-piagam.png',
      summary: 'Membahas Naskah Piagam Jakarta, sikap persatuan mengubah sila pertama, pengesahan oleh PPKI, dan UUD 1945.'
    },
    {
      id: 3,
      title: 'Nilai Keteladanan Pancasila',
      subtitle: 'Iman, Akhlak, Nasionalisme, Gotong Royong & Musyawarah',
      color: '#0096C7',
      accent: '#48CAE4',
      bgSoft: '#EBF9FF',
      image: 'assets/images/bab3-keteladanan.png',
      summary: 'Membahas 6 nilai keteladanan para tokoh perumus Pancasila beserta contoh penerapannya di rumah dan sekolah.'
    },
    {
      id: 4,
      title: 'Pengertian, Fungsi & Ciri Norma',
      subtitle: 'Aturan Sosial, Manfaat & Sifat Norma',
      color: '#10B981',
      accent: '#6EE7B7',
      bgSoft: '#ECFDF5',
      image: 'assets/images/bab4-norma.png',
      summary: 'Membahas arti norma menurut KBBI, fungsi norma menciptakan ketertiban, serta ciri-ciri norma di masyarakat.'
    },
    {
      id: 5,
      title: 'Macam-Macam Norma',
      subtitle: 'Agama, Kesopanan, Kesusilaan & Hukum',
      color: '#9B5DE5',
      accent: '#F15BB5',
      bgSoft: '#F7EEFF',
      image: 'assets/images/bab5-macam-norma.png',
      summary: 'Membahas empat macam norma beserta sumber, sanksi, dan contoh perilaku nyata dalam kehidupan sehari-hari.'
    }
  ];

  var questions = [
    // ==================== BAB 1: SEJARAH KELAHIRAN PANCASILA (1-8) ====================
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
      id: 3,
      chapterId: 1,
      question: 'Tokoh yang menyampaikan usulan dasar negara secara lisan dan tertulis pada tanggal 29 Mei 1945 adalah ...',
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
      id: 4,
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
      id: 5,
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
      id: 6,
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
      id: 7,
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
      id: 8,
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

    // ==================== BAB 2: PIAGAM JAKARTA & PENGESAHAN (9-16) ====================
    {
      id: 9,
      chapterId: 2,
      question: 'Naskah Piagam Jakarta yang memuat rumusan awal Pancasila dirumuskan pada tanggal ...',
      options: [
        '22 Juni 1945',
        '1 Juni 1945',
        '17 Agustus 1945',
        '18 Agustus 1945'
      ],
      correctIndex: 0,
      explanation: 'Naskah Piagam Jakarta disusun oleh Panitia Sembilan pada tanggal 22 Juni 1945.',
      illustrationType: 'piagam-jakarta'
    },
    {
      id: 10,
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
      id: 11,
      chapterId: 2,
      question: 'Siapakah yang menyatakan keberatan terhadap kalimat pada sila pertama dalam Piagam Jakarta demi persatuan bangsa?',
      options: [
        'Seluruh anggota sidang BPUPKI dari Jawa Barat',
        'Para pedagang dari luar negeri',
        'Beberapa tokoh perwakilan dari Indonesia Timur',
        'Para pelajar sekolah dasar di Jakarta'
      ],
      correctIndex: 2,
      explanation: 'Beberapa tokoh perwakilan dari Indonesia Timur menyatakan keberatan terhadap sila pertama dalam Piagam Jakarta karena bangsa Indonesia memiliki beragam agama.',
      illustrationType: 'nusantara-east'
    },
    {
      id: 12,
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
      id: 13,
      chapterId: 2,
      question: 'Pancasila resmi ditetapkan sebagai dasar negara Indonesia pada tanggal ...',
      options: [
        '18 Agustus 1945',
        '22 Juni 1945',
        '29 Mei 1945',
        '17 Agustus 1945'
      ],
      correctIndex: 0,
      explanation: 'Pancasila ditetapkan secara resmi sebagai dasar negara Indonesia pada tanggal 18 Agustus 1945, sehari setelah proklamasi kemerdekaan.',
      illustrationType: 'ppki-uud'
    },
    {
      id: 14,
      chapterId: 2,
      question: 'Lembaga yang mengesahkan Pancasila sebagai dasar negara bersama UUD 1945 adalah ...',
      options: [
        'BPUPKI',
        'PPKI',
        'Panitia Kecil',
        'Komite Olahraga'
      ],
      correctIndex: 1,
      explanation: 'Pancasila ditetapkan sebagai dasar negara oleh PPKI (Panitia Persiapan Kemerdekaan Indonesia) dalam sidang pengesahan UUD 1945.',
      illustrationType: 'ppki-uud'
    },
    {
      id: 15,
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
      id: 16,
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

    // ==================== BAB 3: NILAI KETELADANAN PANCASILA (17-24) ====================
    {
      id: 17,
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
      id: 18,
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
      id: 19,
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
      id: 20,
      chapterId: 3,
      question: 'Arti dari sikap nasionalisme adalah ...',
      options: [
        'Sikap rela berkorban untuk kepentingan pribadi',
        'Sikap merundingkan suatu masalah di desa',
        'Sikap tolong-menolong membersihkan selokan',
        'Sikap cinta tanah air'
      ],
      correctIndex: 3,
      explanation: 'Nasionalisme adalah sikap cinta tanah air dan bangga menjadi bagian dari bangsa Indonesia.',
      illustrationType: 'nasionalisme-flag'
    },
    {
      id: 21,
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
      id: 22,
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
      id: 23,
      chapterId: 3,
      question: 'Warga kampung bekerja bakti membersihkan lingkungan dan membantu korban bencana alam. Sikap tersebut menunjukkan nilai ...',
      options: [
        'Nasionalisme',
        'Beribadah',
        'Gotong royong',
        'Persaingan'
      ],
      correctIndex: 2,
      explanation: 'Gotong royong merupakan sikap tolong-menolong dan kerja sama antarsesama, seperti kerja bakti, kerja kelompok di sekolah, dan membantu korban bencana alam.',
      illustrationType: 'gotong-royong'
    },
    {
      id: 24,
      chapterId: 3,
      question: 'Siswa kelas 5 berdiskusi bersama untuk menentukan tujuan wisata sekolah agar disetujui semua anak. Kegiatan ini menerapkan nilai ...',
      options: [
        'Rela berkorban',
        'Memaksakan pendapat',
        'Menghindari aturan',
        'Musyawarah mufakat'
      ],
      correctIndex: 3,
      explanation: 'Musyawarah mufakat adalah merundingkan suatu hal secara bersama-sama untuk mencapai kesepakatan, seperti diskusi menentukan tujuan wisata atau tugas kelompok.',
      illustrationType: 'musyawarah-circle'
    },

    // ==================== BAB 4: PENGERTIAN, FUNGSI & CIRI NORMA (25-32) ====================
    {
      id: 25,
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
      id: 26,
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
      id: 27,
      chapterId: 4,
      question: 'Siapakah yang wajib menaati aturan atau norma di keluarga, komunitas, maupun negara?',
      options: [
        'Hanya ketua RT dan pejabat pemerintah',
        'Hanya anak-anak sekolah dasar',
        'Semua warga tanpa terkecuali',
        'Hanya orang dewasa yang sudah bekerja'
      ],
      correctIndex: 2,
      explanation: 'Semua warga, baik di dalam lingkungan keluarga, komunitas, maupun negara, wajib menaati aturan atau norma yang berlaku.',
      illustrationType: 'norma-handshake'
    },
    {
      id: 28,
      chapterId: 4,
      question: 'Salah satu fungsi utama norma bagi kehidupan masyarakat adalah ...',
      options: [
        'Membuat warga saling bermusuhan dan bersaing tidak sehat',
        'Membatasi warga agar tidak boleh berpendapat',
        'Menghapus semua kebiasaan baik di lingkungan rumah',
        'Memastikan terciptanya kehidupan masyarakat yang lebih aman dan tertib'
      ],
      correctIndex: 3,
      explanation: 'Fungsi utama norma adalah memastikan terciptanya kehidupan masyarakat yang lebih aman, tertib, dan selaras dengan nilai yang berlaku.',
      illustrationType: 'norma-shield-safe'
    },
    {
      id: 29,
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
      id: 30,
      chapterId: 4,
      question: 'Bagi seorang individu yang baru pindah ke lingkungan baru, norma berfungsi untuk ...',
      options: [
        'Menolak semua budaya yang ada di tempat baru',
        'Menjadi petunjuk hidup dan mendorong individu beradaptasi sesuai nilai yang berlaku',
        'Mengubah seluruh peraturan warga hanya demi keinginannya sendiri',
        'Menghindari perkenalan dengan tetangga sekitar'
      ],
      correctIndex: 1,
      explanation: 'Norma digunakan sebagai petunjuk atau pedoman hidup individu dan mendorong individu beradaptasi dengan lingkungan masyarakat berdasarkan nilai-nilai yang berlaku.',
      illustrationType: 'norma-shield-safe'
    },
    {
      id: 31,
      chapterId: 4,
      question: 'Berikut ini yang termasuk ciri-ciri norma sosial adalah ...',
      options: [
        'Selalu tertulis di papan pengumuman dan dibuat tanpa kesepakatan',
        'Tidak memiliki sanksi apa pun jika dilanggar oleh warga',
        'Umumnya tidak tertulis, merupakan hasil kesepakatan, dibuat secara sadar, dan pelanggarnya mendapat sanksi',
        'Hanya berlaku untuk satu orang saja dan bersifat kaku selamanya'
      ],
      correctIndex: 2,
      explanation: 'Ciri-ciri norma antara lain: umumnya tidak tertulis, hasil kesepakatan, didukung dan ditaati masyarakat, dibuat secara sadar, serta ada sanksi bagi pelanggarnya.',
      illustrationType: 'norma-book'
    },
    {
      id: 32,
      chapterId: 4,
      question: 'Mengapa norma sosial dikatakan dapat mengalami perubahan seiring waktu?',
      options: [
        'Karena norma tidak pernah dipatuhi oleh masyarakat',
        'Karena norma dibuat secara tidak sengaja tanpa tujuan',
        'Karena setiap hari semua aturan dihapus secara acak',
        'Karena norma sosial menyesuaikan diri dengan perubahan sosial di masyarakat'
      ],
      correctIndex: 3,
      explanation: 'Salah satu ciri norma sosial adalah bersifat dinamis, yaitu menyesuaikan dengan perubahan sosial sehingga norma dapat mengalami perubahan.',
      illustrationType: 'norma-change'
    },

    // ==================== BAB 5: MACAM-MACAM NORMA (33-40) ====================
    {
      id: 33,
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
      id: 34,
      chapterId: 5,
      question: 'Norma Agama bersumber dari ... dan sanksi bagi pelanggarnya berupa ...',
      options: [
        'Hati nurani; rasa menyesal dan malu',
        'Kitab Suci; dosa',
        'Negara/penguasa; denda dan penjara',
        'Kebiasaan masyarakat; dicela dan dikucilkan'
      ],
      correctIndex: 1,
      explanation: 'Norma Agama bersumber dari Kitab Suci (wahyu Tuhan) dan memiliki sanksi berupa dosa.',
      illustrationType: 'norma-agama'
    },
    {
      id: 35,
      chapterId: 5,
      question: 'Contoh perilaku sehari-hari yang mencerminkan pelaksanaan Norma Agama adalah ...',
      options: [
        'Memakai helm saat dibonceng naik sepeda motor',
        'Makan menggunakan tangan kanan di meja makan',
        'Rajin melaksanakan salat, puasa, dan beribadah sesuai agama masing-masing',
        'Mengetuk pintu sebelum masuk ke ruang guru'
      ],
      correctIndex: 2,
      explanation: 'Contoh penerapan Norma Agama antara lain melaksanakan salat, berpuasa, berdoa, dan beribadah sesuai ajaran agama masing-masing.',
      illustrationType: 'norma-agama'
    },
    {
      id: 36,
      chapterId: 5,
      question: 'Norma yang bersumber dari tata kelakuan yang sudah menjadi kebiasaan dan sanksinya berupa dicemooh, dicela, atau dikucilkan adalah ...',
      options: [
        'Norma Hukum',
        'Norma Agama',
        'Norma Kesusilaan',
        'Norma Kesopanan'
      ],
      correctIndex: 3,
      explanation: 'Norma Kesopanan bersumber dari tata kelakuan yang sudah menjadi kebiasaan masyarakat, dengan sanksi sosial seperti dicemooh, dicela, atau dikucilkan.',
      illustrationType: 'norma-kesopanan'
    },
    {
      id: 37,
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
      id: 38,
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
      id: 39,
      chapterId: 5,
      question: 'Sinta menemukan dompet teman yang terjatuh lalu segera mengembalikannya dengan jujur. Perilaku Sinta sesuai dengan ...',
      options: [
        'Norma Adat saja',
        'Norma Kesopanan saja',
        'Norma Kesusilaan',
        'Norma Lalu Lintas'
      ],
      correctIndex: 2,
      explanation: 'Berkata jujur, mengembalikan barang temuan, dan menolong orang lain yang membutuhkan adalah contoh penerapan Norma Kesusilaan dari hati nurani.',
      illustrationType: 'norma-kesusilaan'
    },
    {
      id: 40,
      chapterId: 5,
      question: 'Norma yang bersumber dari negara atau penguasa, memiliki sanksi tegas seperti denda atau penjara, serta contohnya adalah memakai helm saat naik motor merupakan ...',
      options: [
        'Norma Kesopanan',
        'Norma Kesusilaan',
        'Norma Agama',
        'Norma Hukum'
      ],
      correctIndex: 3,
      explanation: 'Norma Hukum bersumber dari negara/penguasa dengan sanksi tegas (denda, penjara, hingga hukuman mati), contohnya memakai helm saat mengendarai motor.',
      illustrationType: 'norma-hukum'
    }
  ];

  global.QuizData = {
    chapters: chapters,
    questions: questions
  };
})(window);
