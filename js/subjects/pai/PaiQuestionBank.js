(function (ns) {
  'use strict';

  const P = ns.subjects.PAI_PHOTOS;

  const chapters = [
    {
      id: 1,
      title: 'Surah Al-Ma\'un & Hukum Mim Sukun',
      subtitle: 'Arti Lafal, Tajwid Mim Sukun, Riya & Peduli Yatim',
      color: '#059669',
      accent: '#34D399',
      bgSoft: '#ECFDF5',
      image: P.quranMushaf.src,
      summary: 'Membahas Surah Al-Ma\'un (7 ayat), arti lafal, hukum bacaan mim sukun (Ikhfa Syafawi, Idgham Mimi, Izhar Syafawi), serta perilaku peduli sesama.'
    },
    {
      id: 2,
      title: 'Mengenal Asmaul Husna',
      subtitle: 'Al-Qawiyyu, Al-Mumit, Al-Muhyi & Al-Qayyum',
      color: '#0284C7',
      accent: '#38BDF8',
      bgSoft: '#E0F2FE',
      image: P.kaligrafiAsmaulHusna.src,
      summary: 'Membahas pengertian Asmaul Husna beserta arti dan teladan nyata sifat Al-Qawiyyu, Al-Mumit, Al-Muhyi, dan Al-Qayyum.'
    },
    {
      id: 3,
      title: 'Manusia sebagai Khalifah & Toleransi',
      subtitle: 'Menjaga Bumi, Menghargai Perbedaan & Hidup Rukun',
      color: '#D97706',
      accent: '#FBBF24',
      bgSoft: '#FFFBEB',
      image: P.toleransiIstiqlalKatedral.src,
      summary: 'Membahas tugas mulia manusia sebagai khalifah di bumi, sikap toleransi, menghargai perbedaan suku/budaya/agama, dan menjaga kerukunan.'
    },
    {
      id: 4,
      title: 'Zakat, Infak, dan Sedekah',
      subtitle: 'Ketentuan Zakat Fitrah, Keikhlasan & Manfaat Berbagi',
      color: '#7C3AED',
      accent: '#C084FC',
      bgSoft: '#F5F3FF',
      image: P.berasZakat.src,
      summary: 'Membahas pengertian, takaran zakat fitrah, perbedaan zakat fitrah-infak-sedekah, keikhlasan, serta manfaat berbagi kepada sesama.'
    },
    {
      id: 5,
      title: 'Sejarah Nabi Muhammad saw.',
      subtitle: 'Perjanjian Hudaibiyah, Fathu Makkah & Rendah Hati',
      color: '#E11D48',
      accent: '#FB7185',
      bgSoft: '#FFF1F2',
      image: P.kaabahMakkah.src,
      summary: 'Membahas Perjanjian Hudaibiyah beserta manfaatnya, peristiwa damai Fathu Makkah, serta akhlak pemaaf dan rendah hati Rasulullah saw.'
    }
  ];

  const questions = [
    // ==================== BAB 1: SURAH AL-MA'UN & HUKUM MIM SUKUN (1-24) ====================
    {
      id: 1,
      chapterId: 1,
      question: 'Dalam Al-Qur\'an, Surah Al-Ma\'un terdiri atas berapa ayat?',
      options: ['7 ayat', '5 ayat', '8 ayat', '10 ayat'],
      correctIndex: 0,
      explanation: 'Surah Al-Ma\'un adalah surah ke-107 dalam Al-Qur\'an yang terdiri atas 7 ayat.',
      illustrationType: 'pai-quran',
      photo: P.quranMushaf
    },
    {
      id: 2,
      chapterId: 1,
      question: 'Arti dari kata "Al-Ma\'un" yang menjadi nama surah ke-107 dalam Al-Qur\'an adalah ...',
      options: [
        'Barang-barang yang berguna',
        'Waktu subuh yang terang',
        'Gajah yang sangat besar',
        'Nikmat yang sangat banyak'
      ],
      correctIndex: 0,
      explanation: 'Al-Ma\'un berarti barang-barang yang berguna atau bantuan yang bermanfaat bagi sesama.',
      illustrationType: 'pai-quran',
      photo: P.quranManuskrip
    },
    {
      id: 3,
      chapterId: 1,
      question: 'Surah Al-Ma\'un diturunkan di Kota Makkah sebelum Nabi Muhammad saw. hijrah, sehingga tergolong surah ...',
      options: ['Makkiyah', 'Madaniyah', 'Syamiyah', 'Yamaniyah'],
      correctIndex: 0,
      explanation: 'Surah yang diturunkan sebelum hijrah (di Makkah) disebut golongan Surah Makkiyah.',
      illustrationType: 'pai-quran',
      photo: P.quranManuskrip
    },
    {
      id: 4,
      chapterId: 1,
      question: 'Bunyi ayat pertama Surah Al-Ma\'un ("Ara\'aitallażī yukażżibu bid-dīn") artinya adalah ...',
      options: [
        'Tahukah kamu (orang) yang mendustakan agama?',
        'Maka celakalah bagi orang-orang yang melaksanakan salat',
        'Dan enggan menolong dengan barang-barang berguna',
        'Sesungguhnya Kami telah memberimu nikmat yang banyak'
      ],
      correctIndex: 0,
      explanation: 'Ayat pertama Surah Al-Ma\'un artinya "Tahukah kamu (orang) yang mendustakan agama?".',
      illustrationType: 'pai-quran',
      photo: P.quranMushaf
    },
    {
      id: 5,
      chapterId: 1,
      question: 'Menurut Surah Al-Ma\'un ayat ke-2 ("Fa żālikallażī yadu\'\'ul-yatīm"), salah satu ciri pendusta agama adalah orang yang ...',
      options: [
        'Menghardik dan menyakiti anak yatim',
        'Rajin bersedekah setiap hari Jumat',
        'Mengucapkan salam saat masuk rumah',
        'Menghormati guru di sekolah'
      ],
      correctIndex: 0,
      explanation: 'Lafal "yadu\'\'ul-yatīm" berarti menghardik atau bersikap kasar kepada anak yatim.',
      illustrationType: 'pai-quran',
      photo: P.kotakInfak
    },
    {
      id: 6,
      chapterId: 1,
      question: 'Arti lafal "ṭa\'āmil-miskīn" yang terdapat pada ayat ketiga Surah Al-Ma\'un adalah ...',
      options: [
        'Memberi makan orang miskin',
        'Membaca Al-Qur\'an dengan tartil',
        'Mengerjakan salat tepat waktu',
        'Menjaga kebersihan halaman masjid'
      ],
      correctIndex: 0,
      explanation: 'Ayat ketiga Surah Al-Ma\'un menjelaskan tentang orang yang tidak menganjurkan memberi makan orang miskin ("ṭa\'āmil-miskīn").',
      illustrationType: 'pai-quran',
      photo: P.berasZakat
    },
    {
      id: 7,
      chapterId: 1,
      question: 'Dalam Surah Al-Ma\'un ayat 4 dan 5 disebutkan "Fa wailul lil-muṣallīn, allażīna hum \'an ṣalātihim sāhūn". Golongan yang disebut celaka tersebut adalah orang yang ...',
      options: [
        'Lalai atau menyia-nyiakan salatnya',
        'Salat berjamaah di saf paling depan',
        'Berdoa dengan khusyuk setelah salat',
        'Berwudu dengan air yang bersih'
      ],
      correctIndex: 0,
      explanation: 'Lafal "\'an ṣalātihim sāhūn" artinya mereka yang lalai dari salatnya, seperti menunda-nunda hingga habis waktunya.',
      illustrationType: 'pai-quran',
      photo: P.sholatJamaah
    },
    {
      id: 8,
      chapterId: 1,
      question: 'Arti dari lafal "Allażīna hum yurā\'ūn" pada Surah Al-Ma\'un ayat ke-6 adalah orang-orang yang ...',
      options: [
        'Berbuat riya (ingin dipuji manusia)',
        'Menghormati kedua orang tua',
        'Membantu korban bencana alam',
        'Saling menasihati dalam kebenaran'
      ],
      correctIndex: 0,
      explanation: '"Yurā\'ūn" berasal dari kata riya, yaitu orang-orang yang beribadah atau berbuat baik supaya dilihat dan dipuji orang lain.',
      illustrationType: 'pai-quran',
      photo: P.sholatJamaah
    },
    {
      id: 9,
      chapterId: 1,
      question: 'Sikap melakukan ibadah atau amal kebaikan bukan karena Allah Swt., melainkan agar dipuji oleh teman atau orang lain disebut ...',
      options: ['Riya', 'Ikhlas', 'Tawaduk', 'Amanah'],
      correctIndex: 0,
      explanation: 'Riya adalah beramal agar dilihat dan dipuji orang lain. Ibadah seharusnya dilakukan dengan ikhlas karena Allah Swt.',
      illustrationType: 'pai-quran',
      photo: P.sholatJamaah
    },
    {
      id: 10,
      chapterId: 1,
      question: 'Pada ayat terakhir (ayat ke-7) Surah Al-Ma\'un, Allah Swt. mencela perilaku "wa yamna\'ūnal-mā\'ūn", yang artinya ...',
      options: [
        'Dan enggan memberikan bantuan (barang berguna)',
        'Dan gemar membagikan makanan kepada tetangga',
        'Dan selalu menjaga salat lima waktu',
        'Dan berkata jujur dalam setiap ucapan'
      ],
      correctIndex: 0,
      explanation: 'Ayat ke-7 Surah Al-Ma\'un mengingatkan kita agar tidak kikir atau enggan menolong sesama dengan barang yang berguna.',
      illustrationType: 'pai-quran',
      photo: P.khalifahGotongRoyong
    },
    {
      id: 11,
      chapterId: 1,
      question: 'Jika ada mim sukun (مْ) bertemu huruf ba (ب), hukum bacaannya adalah ...',
      options: ['Ikhfa Syafawi', 'Idgham Mimi', 'Izhar Syafawi', 'Qalqalah Kubra'],
      correctIndex: 0,
      explanation: 'Ikhfa Syafawi terjadi apabila mim sukun (مْ) bertemu huruf ba (ب), dibaca samar di bibir disertai dengung.',
      illustrationType: 'pai-quran',
      photo: P.quranMushaf
    },
    {
      id: 12,
      chapterId: 1,
      question: 'Hukum bacaan apabila mim sukun (مْ) bertemu huruf mim (م) disebut ...',
      options: ['Idgham Mimi (Mutamatsilain)', 'Ikhfa Syafawi', 'Izhar Syafawi', 'Mad Thabi\'i'],
      correctIndex: 0,
      explanation: 'Apabila mim sukun (مْ) bertemu huruf mim (م), hukum bacaannya adalah Idgham Mimi (disebut juga Idgham Mutamatsilain) yang dibaca melebur dengan dengung.',
      illustrationType: 'pai-quran',
      photo: P.quranMushaf
    },
    {
      id: 13,
      chapterId: 1,
      question: 'Hukum bacaan Izhar Syafawi terjadi ketika mim sukun (مْ) bertemu dengan ...',
      options: [
        'Semua huruf hijaiyah selain mim (م) dan ba (ب)',
        'Huruf mim (م) saja',
        'Huruf ba (ب) saja',
        'Huruf nun sukun dan tanwin'
      ],
      correctIndex: 0,
      explanation: 'Izhar Syafawi terjadi apabila mim sukun (مْ) bertemu huruf hijaiyah selain mim (م) dan ba (ب), dan cara membacanya harus jelas tanpa dengung.',
      illustrationType: 'pai-quran',
      photo: P.quranMushaf
    },
    {
      id: 14,
      chapterId: 1,
      question: 'Dalam Surah Al-Ma\'un ayat ke-5 terdapat potongan lafal "هُمْ عَنْ" (hum \'an). Mim sukun bertemu huruf \'ain (\'ع\') merupakan contoh bacaan ...',
      options: ['Izhar Syafawi', 'Ikhfa Syafawi', 'Idgham Mimi', 'Idgham Bighunnah'],
      correctIndex: 0,
      explanation: 'Huruf \'ain (\'ع\') bukan mim maupun ba, sehingga mim sukun pada "hum \'an" dibaca jelas (Izhar Syafawi).',
      illustrationType: 'pai-quran',
      photo: P.quranMushaf
    },
    {
      id: 15,
      chapterId: 1,
      question: 'Potongan lafal "هُمْ يُرَاءُونَ" (hum yurā\'ūn) pada Surah Al-Ma\'un ayat ke-6 mengandung hukum bacaan mim sukun bertemu ya (ي), yaitu ...',
      options: ['Izhar Syafawi', 'Idgham Mimi', 'Ikhfa Syafawi', 'Iqlab'],
      correctIndex: 0,
      explanation: 'Mim sukun bertemu huruf ya (ي) pada "hum yurā\'ūn" dibaca jelas tanpa dengung karena termasuk Izhar Syafawi.',
      illustrationType: 'pai-quran',
      photo: P.quranMushaf
    },
    {
      id: 16,
      chapterId: 1,
      question: 'Cara membaca hukum bacaan Ikhfa Syafawi pada mim sukun bertemu ba (ب) yang benar adalah ...',
      options: [
        'Dibaca samar-samar di antara dua bibir dengan dengung sekitar 2 harakat',
        'Dibaca sangat cepat tanpa suara dengung sedikit pun',
        'Dipantulkan dengan suara membal keras',
        'Dibaca panjang sampai enam harakat'
      ],
      correctIndex: 0,
      explanation: 'Ikhfa artinya samar dan syafawi artinya bibir; mim sukun bertemu ba dibaca samar di bibir dengan dengung.',
      illustrationType: 'pai-quran',
      photo: P.quranMushaf
    },
    {
      id: 17,
      chapterId: 1,
      question: 'Manakah potongan lafal berikut yang mengandung hukum bacaan Idgham Mimi?',
      options: [
        'لَهُمْ مَغْفِرَةٌ (lahum maghfirah)',
        'هُمْ عَنْ صَلَاتِهِمْ (hum \'an ṣalātihim)',
        'تَرْمِيهِمْ بِحِجَارَةٍ (tarmīhim biḥijārah)',
        'لَهُمْ أَجْرٌ (lahum ajrun)'
      ],
      correctIndex: 0,
      explanation: 'Pada lafal "lahum maghfirah", mim sukun bertemu huruf mim berharakat sehingga dibaca Idgham Mimi.',
      illustrationType: 'pai-quran',
      photo: P.quranManuskrip
    },
    {
      id: 18,
      chapterId: 1,
      question: 'Lafal "تَرْمِيهِمْ بِحِجَارَةٍ" (tarmīhim biḥijārah) mengandung hukum bacaan ... karena mim sukun bertemu huruf ba (ب).',
      options: ['Ikhfa Syafawi', 'Izhar Syafawi', 'Idgham Mimi', 'Mad Wajib'],
      correctIndex: 0,
      explanation: 'Mim sukun pada "tarmīhim" bertemu huruf ba pada "biḥijārah" merupakan contoh hukum bacaan Ikhfa Syafawi.',
      illustrationType: 'pai-quran',
      photo: P.quranMushaf
    },
    {
      id: 19,
      chapterId: 1,
      question: 'Setelah memahami isi kandungan Surah Al-Ma\'un, sikap terbaik siswa kelas 5 SD terhadap teman yang menjadi anak yatim adalah ...',
      options: [
        'Menyayangi, menghormati, dan menolongnya dengan tulus',
        'Menjauhinya saat bermain di halaman sekolah',
        'Membentaknya ketika tidak sengaja menjatuhkan pensil',
        'Menyembunyikan bekal makanan agar tidak diminta'
      ],
      correctIndex: 0,
      explanation: 'Surah Al-Ma\'un mengajarkan agar kita menyayangi dan menyantuni anak yatim, bukan menghardiknya.',
      illustrationType: 'pai-quran',
      photo: P.khalifahGotongRoyong
    },
    {
      id: 20,
      chapterId: 1,
      question: 'Raka segera bangkit melaksanakan salat Zuhur ketika azan berkumandang agar tidak menunda waktu salat. Sikap Raka menghindari sifat tercela dalam Surah Al-Ma\'un yaitu ...',
      options: [
        'Lalai terhadap salat',
        'Menghardik anak yatim',
        'Mencuri harta milik orang lain',
        'Enggan belajar ilmu agama'
      ],
      correctIndex: 0,
      explanation: 'Salat tepat waktu menghindarkan kita dari ancaman ayat 4–5 Surah Al-Ma\'un tentang orang yang lalai terhadap salatnya.',
      illustrationType: 'pai-quran',
      photo: P.sholatJamaah
    },
    {
      id: 21,
      chapterId: 1,
      question: 'Sinta meminjamkan penghapus dan pensil cadangannya kepada teman sebangku yang lupa membawa alat tulis. Sinta telah mengamalkan pesan Surah Al-Ma\'un ayat ke-7 yaitu ...',
      options: [
        'Suka menolong dengan barang-barang yang berguna',
        'Melakukan ibadah hanya agar dipuji teman',
        'Membeli makanan mahal setiap hari',
        'Menunda salat hingga waktu hampir habis'
      ],
      correctIndex: 0,
      explanation: 'Meminjamkan alat tulis adalah contoh ringan membantu dengan barang yang berguna (kebalikan dari "yamna\'ūnal-mā\'ūn").',
      illustrationType: 'pai-quran',
      photo: P.khalifahGotongRoyong
    },
    {
      id: 22,
      chapterId: 1,
      question: 'Berikut ini merupakan pesan pokok kandungan Surah Al-Ma\'un, KECUALI ...',
      options: [
        'Larangan memamerkan ibadah saat membantu teman (riya)',
        'Perintah menyantuni anak yatim dan memberi makan orang miskin',
        'Anjuran menunda salat supaya terlihat sibuk',
        'Perintah menolong sesama dengan barang-barang berguna'
      ],
      correctIndex: 2,
      explanation: 'Surah Al-Ma\'un justru mengecam orang yang lalai/menunda salat dan memerintahkan kita salat tepat waktu serta peduli sesama.',
      illustrationType: 'pai-quran',
      photo: P.sholatJamaah
    },
    {
      id: 23,
      chapterId: 1,
      question: 'Di bawah ini contoh perilaku yang terhindar dari sifat riya adalah ...',
      options: [
        'Fajar memasukkan uang ke kotak infak masjid tanpa perlu diceritakan ke semua teman',
        'Fajar baru mau menyapu kelas jika guru dan teman-teman melihatnya',
        'Fajar membanggakan jumlah salatnya di depan kelas agar dipuji',
        'Fajar memfoto pemberiannya lalu menyombongkannya di kelas'
      ],
      correctIndex: 0,
      explanation: 'Berinfak dengan sembunyi-sembunyi tanpa pamer merupakan contoh sikap ikhlas yang menjauhkan diri dari sifat riya.',
      illustrationType: 'pai-quran',
      photo: P.kotakInfak
    },
    {
      id: 24,
      chapterId: 1,
      question: 'Huruf yang membuat bacaan mim sukun dibaca Ikhfa Syafawi dan Idgham Mimi masing-masing adalah ...',
      options: [
        'Ba (ب) dan Mim (م)',
        'Alif (ا) dan Nun (ن)',
        'Lam (ل) dan Ra (ر)',
        'Sin (س) dan Syin (ش)'
      ],
      correctIndex: 0,
      explanation: 'Mim sukun bertemu ba (ب) = Ikhfa Syafawi; mim sukun bertemu mim (م) = Idgham Mimi; bertemu huruf lainnya = Izhar Syafawi.',
      illustrationType: 'pai-quran',
      photo: P.quranMushaf
    },

    // ==================== BAB 2: MENGENAL ASMAUL HUSNA (25-48) ====================
    {
      id: 25,
      chapterId: 2,
      question: 'Arti dari istilah "Asmaul Husna" adalah ...',
      options: [
        'Nama-nama Allah Swt. yang baik dan indah',
        'Kisah perjalanan para rasul pilihan',
        'Kumpulan hukum ibadah di bulan Ramadan',
        'Daftar nama-nama malaikat pencatat amal'
      ],
      correctIndex: 0,
      explanation: 'Asmaul Husna berasal dari bahasa Arab yang berarti nama-nama Allah Swt. yang paling baik, indah, dan agung (berjumlah 99).',
      illustrationType: 'pai-asmaul',
      photo: P.kaligrafiAsmaulHusna
    },
    {
      id: 26,
      chapterId: 2,
      question: 'Jumlah Asmaul Husna yang diketahui dalam ajaran Islam dan sering kita baca ketika berdoa adalah ...',
      options: ['99 nama', '25 nama', '10 nama', '50 nama'],
      correctIndex: 0,
      explanation: 'Asmaul Husna berjumlah 99 nama indah milik Allah Swt.',
      illustrationType: 'pai-asmaul',
      photo: P.kaligrafiAllah
    },
    {
      id: 27,
      chapterId: 2,
      question: 'Asmaul Husna "Al-Qawiyyu" (الْقَوِيُّ) memiliki arti bahwa Allah Swt. adalah Dzat yang ...',
      options: [
        'Maha Kuat',
        'Maha Mematikan',
        'Maha Menghidupkan',
        'Maha Berdiri Sendiri'
      ],
      correctIndex: 0,
      explanation: 'Al-Qawiyyu berarti Allah Swt. Maha Kuat; kekuatan-Nya sempurna dan tidak ada satu makhluk pun yang mampu menandingi-Nya.',
      illustrationType: 'pai-asmaul',
      photo: P.kaligrafiAsmaulHusna
    },
    {
      id: 28,
      chapterId: 2,
      question: 'Asmaul Husna "Al-Mumit" (الْمُمِيتُ) artinya adalah Allah Swt. Maha ...',
      options: [
        'Mematikan semua makhluk hidup pada waktunya',
        'Menghidupkan tanah yang gersang',
        'Mengatur rezeki seluruh burung di udara',
        'Mendengar doa hamba-hamba-Nya'
      ],
      correctIndex: 0,
      explanation: 'Al-Mumit artinya Maha Mematikan. Setiap makhluk bernyawa pasti mengalami kematian sesuai ketetapan Allah Swt.',
      illustrationType: 'pai-asmaul',
      photo: P.kaligrafiAllah
    },
    {
      id: 29,
      chapterId: 2,
      question: 'Asmaul Husna "Al-Muhyi" (الْمُحْيِي) berarti Allah Swt. Maha ...',
      options: [
        'Menghidupkan',
        'Mematikan',
        'Berdiri Sendiri',
        'Melihat'
      ],
      correctIndex: 0,
      explanation: 'Al-Muhyi artinya Maha Menghidupkan. Allah Swt. yang memberi kehidupan kepada manusia, hewan, dan tumbuhan.',
      illustrationType: 'pai-asmaul',
      photo: P.alamCiptaan
    },
    {
      id: 30,
      chapterId: 2,
      question: 'Asmaul Husna "Al-Qayyum" (الْقَيُّومُ) mengandung arti bahwa Allah Swt. Maha ...',
      options: [
        'Berdiri Sendiri (Mandiri dan mengurus makhluk-Nya)',
        'Mematikan seluruh makhluk',
        'Menurunkan hujan dari langit',
        'Mengampuni dosa hamba-Nya'
      ],
      correctIndex: 0,
      explanation: 'Al-Qayyum artinya Allah Maha Berdiri Sendiri (tidak membutuhkan bantuan siapa pun) serta terus-menerus mengurus seluruh alam semesta.',
      illustrationType: 'pai-asmaul',
      photo: P.kaligrafiAsmaulHusna
    },
    {
      id: 31,
      chapterId: 2,
      question: 'Manakah bukti kebesaran Allah Swt. sebagai Al-Muhyi (Maha Menghidupkan) yang bisa kita amati di alam sekitar?',
      options: [
        'Tanah kering yang kembali menumbuhkan tanaman hijau subur setelah turun hujan',
        'Batu-batu besar yang tetap diam di dasar sungai',
        'Buku pelajaran yang tersusun rapi di atas rak',
        'Lampu ruang tamu yang menyala saat sakelar ditekan'
      ],
      correctIndex: 0,
      explanation: 'Allah menghidupkan tanah yang tandus dengan air hujan sehingga tumbuhan tumbuh subur dan memberi kehidupan.',
      illustrationType: 'pai-asmaul',
      photo: P.alamCiptaan
    },
    {
      id: 32,
      chapterId: 2,
      question: 'Contoh sikap meneladani Asmaul Husna Al-Qayyum dalam kehidupan siswa kelas 5 SD adalah ...',
      options: [
        'Merapikan kamar tidur, menyiapkan seragam, dan mengerjakan PR secara mandiri',
        'Menunggu ibu menyiapkan seluruh buku pelajaran setiap pagi',
        'Menyontek pekerjaan teman saat ulangan harian',
        'Menyerahkan seluruh tugas piket kelas kepada teman lain'
      ],
      correctIndex: 0,
      explanation: 'Meneladani Al-Qayyum (Maha Berdiri Sendiri) diwujudkan dengan melatih kemandirian dan tanggung jawab sehari-hari.',
      illustrationType: 'pai-asmaul',
      photo: P.khalifahGotongRoyong
    },
    {
      id: 33,
      chapterId: 2,
      question: 'Bagaimana cara anak kelas 5 SD meneladani sifat Allah Swt. Al-Qawiyyu (Maha Kuat)?',
      options: [
        'Menjaga kesehatan tubuh, rajin beribadah agar iman kuat, dan membantu teman yang lemah',
        'Menggunakan tenaga fisik untuk menakut-nakuti adik kelas',
        'Menyombongkan badan yang besar di lapangan sekolah',
        'Malas berolahraga dan sering begadang'
      ],
      correctIndex: 0,
      explanation: 'Meneladani Al-Qawiyyu berarti menjaga kekuatan fisik dan keteguhan iman untuk berbuat kebaikan dan menolong yang lemah.',
      illustrationType: 'pai-asmaul',
      photo: P.khalifahGotongRoyong
    },
    {
      id: 34,
      chapterId: 2,
      question: 'Sikap yang tepat sebagai wujud meneladani Asmaul Husna Al-Mumit (Maha Mematikan) adalah ...',
      options: [
        'Memanfaatkan waktu sebaik mungkin untuk beribadah dan berbuat baik sebelum ajal tiba',
        'Bermain sepanjang waktu tanpa pernah mengingat kewajiban salat',
        'Takut melakukan perbuatan baik karena khawatir diejek teman',
        'Merasa diri akan hidup selamanya di dunia'
      ],
      correctIndex: 0,
      explanation: 'Mengimani Al-Mumit mendorong kita bersungguh-sungguh beramal saleh dan menjauhi perbuatan dosa.',
      illustrationType: 'pai-asmaul',
      photo: P.sholatJamaah
    },
    {
      id: 35,
      chapterId: 2,
      question: 'Dina rajin menyirami tanaman bunga di halaman rumah agar tidak layu dan merawat kucing peliharaannya dengan penuh kasih sayang. Sikap Dina meneladani Asmaul Husna ...',
      options: ['Al-Muhyi', 'Al-Mumit', 'Al-Qayyum', 'Al-Qawiyyu'],
      correctIndex: 0,
      explanation: 'Merawat kehidupan makhluk lain seperti menyirami tanaman dan menjaga kesehatan merupakan wujud meneladani Al-Muhyi.',
      illustrationType: 'pai-asmaul',
      photo: P.alamCiptaan
    },
    {
      id: 36,
      chapterId: 2,
      question: 'Meskipun menjadi juara kelas dan bertubuh paling tinggi, Aldi tidak pernah sombong dan justru sering membantu teman membawa buku ke perpustakaan. Aldi meneladani sifat ...',
      options: [
        'Al-Qawiyyu',
        'Al-Mumit',
        'Sifat malas',
        'Sifat riya'
      ],
      correctIndex: 0,
      explanation: 'Menggunakan kekuatan dan kelebihan diri untuk membantu sesama tanpa sombong adalah teladan dari Al-Qawiyyu.',
      illustrationType: 'pai-asmaul',
      photo: P.khalifahGotongRoyong
    },
    {
      id: 37,
      chapterId: 2,
      question: 'Pasangan Asmaul Husna dan artinya berikut ini yang PALING TEPAT adalah ...',
      options: [
        'Al-Qawiyyu = Maha Kuat; Al-Qayyum = Maha Berdiri Sendiri',
        'Al-Muhyi = Maha Mematikan; Al-Mumit = Maha Menghidupkan',
        'Al-Qayyum = Maha Kuat; Al-Qawiyyu = Maha Mematikan',
        'Al-Mumit = Maha Berdiri Sendiri; Al-Muhyi = Maha Kuat'
      ],
      correctIndex: 0,
      explanation: 'Al-Qawiyyu = Maha Kuat, Al-Mumit = Maha Mematikan, Al-Muhyi = Maha Menghidupkan, dan Al-Qayyum = Maha Berdiri Sendiri.',
      illustrationType: 'pai-asmaul',
      photo: P.kaligrafiAsmaulHusna
    },
    {
      id: 38,
      chapterId: 2,
      question: 'Mengapa Allah Swt. memiliki nama Al-Qayyum (Maha Berdiri Sendiri)?',
      options: [
        'Karena Allah tidak pernah membutuhkan pertolongan siapa pun dalam mencipta dan mengurus alam semesta',
        'Karena Allah memerlukan bantuan manusia untuk mengatur siang dan malam',
        'Karena hanya manusia yang dapat hidup sendiri tanpa bantuan orang lain',
        'Karena alam semesta dapat bergerak sendiri tanpa pencipta'
      ],
      correctIndex: 0,
      explanation: 'Allah Swt. Maha Berdiri Sendiri dan tidak bergantung pada makhluk mana pun; sebaliknya seluruh makhluk bergantung kepada Allah.',
      illustrationType: 'pai-asmaul',
      photo: P.kaligrafiAllah
    },
    {
      id: 39,
      chapterId: 2,
      question: 'Ketika melihat teman bersedih karena anggota keluarganya meninggal dunia, keyakinan terhadap Asmaul Husna Al-Mumit mengajarkan kita untuk ...',
      options: [
        'Sabar, mendoakan yang terbaik, dan menguatkan hati teman',
        'Marah-marah dan menyalahkan keadaan',
        'Menertawakan kesedihan teman tersebut',
        'Melupakan kewajiban beribadah kepada Allah Swt.'
      ],
      correctIndex: 0,
      explanation: 'Meyakini Allah Al-Mumit membuat kita ikhlas, sabar, dan mendoakan sesama bahwa hidup dan mati berada di tangan Allah Swt.',
      illustrationType: 'pai-asmaul',
      photo: P.sholatJamaah
    },
    {
      id: 40,
      chapterId: 2,
      question: 'Beni berangkat sekolah tepat waktu, menyiapkan perlengkapan tulisnya sendiri tanpa menyuruh kakaknya, dan selalu membereskan meja belajar seusai belajar. Perilaku Beni mencerminkan teladan ...',
      options: ['Al-Qayyum', 'Al-Mumit', 'Al-Muhyi', 'Al-Khaliq'],
      correctIndex: 0,
      explanation: 'Kebiasaan mandiri dan tidak merepotkan orang lain untuk tugas yang bisa dikerjakan sendiri adalah cerminan meneladani Al-Qayyum.',
      illustrationType: 'pai-asmaul',
      photo: P.istiqlalExterior
    },
    {
      id: 41,
      chapterId: 2,
      question: 'Cara kita meneladani Asmaul Husna dalam doa sehari-hari sesuai perintah Al-Qur\'an adalah ...',
      options: [
        'Berdoa dan memohon kepada Allah Swt. dengan menyebut nama-nama-Nya yang indah (Asmaul Husna)',
        'Menghafalkan nama-nama indah hanya saat ujian saja lalu melupakannya',
        'Menulis Asmaul Husna tanpa mau mengamalkan sikap baiknya',
        'Berdoa sambil bercanda dan berbicara keras'
      ],
      correctIndex: 0,
      explanation: 'Allah memerintahkan umat Islam berdoa menyebut Asmaul Husna serta meneladani sifat mulia-Nya dalam perilaku nyata.',
      illustrationType: 'pai-asmaul',
      photo: P.kaligrafiAsmaulHusna
    },
    {
      id: 42,
      chapterId: 2,
      question: 'Manakah pasangan sifat Allah Swt. yang bermakna saling berpasangan antara memberi kehidupan dan menetapkan kematian?',
      options: [
        'Al-Muhyi dan Al-Mumit',
        'Al-Qawiyyu dan Al-Qayyum',
        'Al-Qayyum dan Al-Muhyi',
        'Al-Qawiyyu dan Al-Mumit'
      ],
      correctIndex: 0,
      explanation: 'Al-Muhyi berarti Maha Menghidupkan sedangkan Al-Mumit berarti Maha Mematikan.',
      illustrationType: 'pai-asmaul',
      photo: P.alamCiptaan
    },
    {
      id: 43,
      chapterId: 2,
      question: 'Saat menghadapi ujian sekolah yang cukup sulit, seorang muslim yang meneladani Al-Qawiyyu tidak mudah berputus asa karena yakin bahwa ...',
      options: [
        'Kekuatan dan pertolongan sejati datang dari Allah Yang Maha Kuat setelah kita berusaha keras',
        'Ujian bisa diselesaikan dengan menyontek jawaban teman',
        'Tidak perlu belajar karena semua hasil sudah pasti bagus',
        'Lebih baik menyerah sebelum mencoba menjawab soal'
      ],
      correctIndex: 0,
      explanation: 'Meneladani Al-Qawiyyu menumbuhkan jiwa yang tangguh, rajin belajar, dan selalu bersandar kepada kekuatan Allah Swt.',
      illustrationType: 'pai-asmaul',
      photo: P.heroIstiqlal
    },
    {
      id: 44,
      chapterId: 2,
      question: 'Berikut ini yang BUKAN termasuk contoh meneladani empat Asmaul Husna (Al-Qawiyyu, Al-Mumit, Al-Muhyi, Al-Qayyum) adalah ...',
      options: [
        'Selalu meminta orang tua mengerjakan semua PR sekolah',
        'Rajin salat dan beramal saleh sebagai bekal kehidupan akhirat',
        'Merawat tanaman di kebun sekolah agar tetap hidup subur',
        'Berani menolong teman yang kesulitan dengan tulus'
      ],
      correctIndex: 0,
      explanation: 'Meminta orang tua mengerjakan semua PR adalah sikap tidak mandiri dan bertentangan dengan teladan Al-Qayyum.',
      illustrationType: 'pai-asmaul',
      photo: P.kaligrafiAsmaulHusna
    },
    {
      id: 45,
      chapterId: 2,
      question: 'Ketika melihat orang sakit atau membutuhkan pertolongan medis/makanan agar tetap sehat, sikap meneladani Al-Muhyi yang dapat dilakukan adalah ...',
      options: [
        'Menjenguk, mendoakan kesembuhannya, dan membantu sebisanya',
        'Membiarkannya tanpa menanyakan kabarnya',
        'Mengajak teman-teman membuat keributan di dekatnya',
        'Menyalahkan orang tersebut karena sakit'
      ],
      correctIndex: 0,
      explanation: 'Menghargai dan merawat kehidupan sesama dengan menjenguk, mendoakan, dan membantu adalah wujud meneladani Al-Muhyi.',
      illustrationType: 'pai-asmaul',
      photo: P.khalifahGotongRoyong
    },
    {
      id: 46,
      chapterId: 2,
      question: 'Allah Swt. menumbuhkan benih padi di sawah dan memberi napas kehidupan bagi seluruh makhluk. Hal ini menunjukkan Allah Swt. bersifat ...',
      options: ['Al-Muhyi', 'Al-Mumit', 'Al-Qayyum', 'Al-Qawiyyu'],
      correctIndex: 0,
      explanation: 'Memberi kehidupan kepada manusia, hewan, dan tumbuhan merupakan bukti sifat Al-Muhyi (Maha Menghidupkan).',
      illustrationType: 'pai-asmaul',
      photo: P.alamCiptaan
    },
    {
      id: 47,
      chapterId: 2,
      question: 'Dalam kaligrafi mihrab masjid sering terukir nama-nama mulia Allah Swt., seperti "Al-Qawiyyu" (القوي) yang mengingatkan manusia bahwa ...',
      options: [
        'Hanya Allah Swt. pemilik kekuatan mutlak sehingga manusia tidak boleh bersikap sombong',
        'Manusia adalah makhluk terkuat yang tidak perlu berdoa',
        'Kekuatan fisik boleh digunakan untuk mengejek orang lain',
        'Orang yang kuat tidak perlu menjaga kesehatan'
      ],
      correctIndex: 0,
      explanation: 'Mengingat sifat Al-Qawiyyu membuat manusia rendah hati dan selalu memohon pertolongan kepada Allah Swt.',
      illustrationType: 'pai-asmaul',
      photo: P.kaligrafiAsmaulHusna
    },
    {
      id: 48,
      chapterId: 2,
      question: 'Menggunakan kata "Mandiri" sebagai karakter utama pelajar Pancasila sejalan dengan pengamalan Asmaul Husna ...',
      options: ['Al-Qayyum', 'Al-Mumit', 'Al-Muhyi', 'Al-Ghafur'],
      correctIndex: 0,
      explanation: 'Al-Qayyum (Maha Berdiri Sendiri) mengajarkan anak untuk bersikap mandiri dan bertanggung jawab.',
      illustrationType: 'pai-asmaul',
      photo: P.istiqlalExterior
    },

    // ==================== BAB 3: MANUSIA SEBAGAI KHALIFAH & TOLERANSI (49-72) ====================
    {
      id: 49,
      chapterId: 3,
      question: 'Arti dari tugas manusia sebagai "khalifah" di muka bumi adalah ...',
      options: [
        'Pemimpin dan pengelola yang bertugas memakmurkan serta menjaga bumi',
        'Penguasa yang bebas merusak hutan demi keuntungan pribadi',
        'Penonton yang tidak peduli terhadap kebersihan lingkungan',
        'Pihak yang hanya tinggal di rumah tanpa bekerja sama'
      ],
      correctIndex: 0,
      explanation: 'Khalifah berarti wakil atau pemimpin yang diberi amanah oleh Allah Swt. untuk menjaga, mengelola, dan memakmurkan bumi.',
      illustrationType: 'pai-asmaul',
      photo: P.jagaSungai
    },
    {
      id: 50,
      chapterId: 3,
      question: 'Salah satu tugas utama manusia sebagai khalifah di muka bumi terhadap alam sekitar adalah ...',
      options: [
        'Menjaga kelestarian alam, menanam pohon, dan tidak membuang sampah ke sungai',
        'Menebang seluruh pohon secara sembarangan tanpa menanam kembali',
        'Membuang limbah plastik ke selokan kampung',
        'Membakar hutan agar cepat bersih'
      ],
      correctIndex: 0,
      explanation: 'Sebagai khalifah, manusia berkewajiban menjaga kelestarian alam dan dilarang membuat kerusakan di bumi.',
      illustrationType: 'pai-asmaul',
      photo: P.jagaSungai
    },
    {
      id: 51,
      chapterId: 3,
      question: 'Selain menjaga alam, tugas manusia sebagai khalifah dalam hubungan dengan sesama manusia adalah ...',
      options: [
        'Mewujudkan kehidupan yang damai, adil, dan saling menghargai perbedaan',
        'Mencari-cari kesalahan tetangga agar terjadi perselisihan',
        'Memaksa semua orang menyukai makanan yang sama',
        'Membentuk kelompok untuk mengejek budaya daerah lain'
      ],
      correctIndex: 0,
      explanation: 'Manusia sebagai khalifah bertugas menciptakan kedamaian, keadilan, serta kerukunan antarsesama.',
      illustrationType: 'pai-asmaul',
      photo: P.khalifahGotongRoyong
    },
    {
      id: 52,
      chapterId: 3,
      question: 'Sikap saling menghormati, menghargai, dan menerima perbedaan suku, budaya, maupun agama agar hidup damai disebut ...',
      options: ['Toleransi (Tasamuh)', 'Egois', 'Riya', 'Kikir'],
      correctIndex: 0,
      explanation: 'Toleransi (dalam Islam disebut tasamuh) adalah sikap saling menghormati dan menghargai perbedaan antarsesama.',
      illustrationType: 'pai-asmaul',
      photo: P.toleransiIstiqlalKatedral
    },
    {
      id: 53,
      chapterId: 3,
      question: 'Di Jakarta, Masjid Istiqlal dan Gereja Katedral berdiri saling berhadapan serta saling membantu menyediakan lahan parkir saat hari besar agama. Peristiwa nyata ini menunjukkan nilai ...',
      options: [
        'Toleransi dan kerukunan antarumat beragama',
        'Persaingan tidak sehat antarwarga',
        'Menolak bekerja sama dengan tetangga',
        'Sifat malas bergotong royong'
      ],
      correctIndex: 0,
      explanation: 'Masjid Istiqlal dan Gereja Katedral menjadi simbol nyata toleransi dan kerukunan antarumat beragama di Indonesia.',
      illustrationType: 'pai-asmaul',
      photo: P.toleransiIstiqlalKatedral
    },
    {
      id: 54,
      chapterId: 3,
      question: 'Allah Swt. menciptakan manusia berbangsa-bangsa dan bersuku-suku berbeda dengan tujuan agar mereka ...',
      options: [
        'Saling mengenal dan hidup rukun dalam kebaikan',
        'Saling bermusuhan dan merasa paling hebat',
        'Tidak mau berbicara dengan orang dari suku lain',
        'Menjelek-jelekkan bahasa daerah lain'
      ],
      correctIndex: 0,
      explanation: 'Perbedaan adalah kehendak Allah Swt. agar manusia saling mengenal (lita\'ārafū), bekerja sama, dan saling menghormati.',
      illustrationType: 'pai-asmaul',
      photo: P.khalifahGotongRoyong
    },
    {
      id: 55,
      chapterId: 3,
      question: 'Ketika teman yang berbeda agama sedang melaksanakan ibadah sesuai keyakinannya, sikap toleransi yang benar adalah ...',
      options: [
        'Menjaga ketenangan dan tidak mengganggu jalannya ibadahnya',
        'Membuat suara gaduh di dekat tempat ibadahnya',
        'Mengejek tata cara ibadahnya di depan teman lain',
        'Melarangnya beribadah sesuai keyakinannya'
      ],
      correctIndex: 0,
      explanation: 'Menjaga ketenangan dan memberi kesempatan teman beribadah sesuai keyakinannya adalah wujud toleransi sejati.',
      illustrationType: 'pai-asmaul',
      photo: P.toleransiIstiqlalKatedral
    },
    {
      id: 56,
      chapterId: 3,
      question: 'Prinsip toleransi beragama dalam ajaran Islam menegaskan bahwa dalam hal keyakinan dan ibadah berlaku aturan ...',
      options: [
        '"Bagimu agamamu, dan bagiku agamaku" — saling menghormati tanpa mencampuradukkan akidah',
        'Boleh memaksa teman mengikuti ibadah agama kita',
        'Harus meninggalkan ibadah wajib agar disukai teman',
        'Tidak boleh berteman dengan orang yang berbeda suku'
      ],
      correctIndex: 0,
      explanation: 'Islam mengajarkan prinsip "lakum dīnukum wa liya dīn": tetap teguh pada akidah masing-masing sambil menjaga kerukunan sosial.',
      illustrationType: 'pai-asmaul',
      photo: P.toleransiIstiqlalKatedral
    },
    {
      id: 57,
      chapterId: 3,
      question: 'Di kelas 5 terdapat siswa baru berasal dari suku dan daerah yang berbeda. Sikap menghargai perbedaan yang paling tepat adalah ...',
      options: [
        'Menyambutnya dengan ramah, mengajaknya bermain, dan menghargai logat bahasanya',
        'Menertawakan logat bicara dan pakaian adat daerahnya',
        'Membiarkannya duduk sendirian tanpa diajak berkenalan',
        'Hanya mau berteman dengan anak dari satu suku yang sama'
      ],
      correctIndex: 0,
      explanation: 'Menghargai perbedaan suku dan budaya dimulai dari menyambut teman baru dengan hangat serta tidak mengejek latar belakangnya.',
      illustrationType: 'pai-asmaul',
      photo: P.khalifahGotongRoyong
    },
    {
      id: 58,
      chapterId: 3,
      question: 'Manakah kegiatan di sekolah yang mencerminkan hidup rukun dalam keberagaman?',
      options: [
        'Bekerja sama membersihkan halaman kelas bersama seluruh teman tanpa membeda-bedakan latar belakang',
        'Membentuk geng eksklusif dan memusuhi kelompok lain',
        'Berebut bola di lapangan sampai bertengkar',
        'Menolak duduk sebangku dengan teman dari daerah lain'
      ],
      correctIndex: 0,
      explanation: 'Gotong royong dan kerja sama tanpa membeda-bedakan latar belakang menumbuhkan hidup rukun di sekolah.',
      illustrationType: 'pai-asmaul',
      photo: P.khalifahGotongRoyong
    },
    {
      id: 59,
      chapterId: 3,
      question: 'Sebagai khalifah Allah di muka bumi, tindakan apa yang seharusnya kita lakukan saat melihat keran air di masjid atau sekolah lupa dimatikan?',
      options: [
        'Segera menutup keran air agar tidak terbuang sia-sia',
        'Membiarkannya mengalir terus karena bukan urusan kita',
        'Bermain menyipratkan air hingga lantai licin',
        'Menyalahkan petugas kebersihan sekolah'
      ],
      correctIndex: 0,
      explanation: 'Menjaga kelestarian air dan tidak boros adalah tanggung jawab nyata manusia sebagai khalifah di bumi.',
      illustrationType: 'pai-asmaul',
      photo: P.jagaSungai
    },
    {
      id: 60,
      chapterId: 3,
      question: 'Mengikuti kegiatan kerja bakti membersihkan sungai bersama warga adalah bentuk pengamalan tugas khalifah, yaitu ...',
      options: [
        'Memelihara kebersihan dan kelestarian lingkungan demi kebaikan bersama',
        'Merusak ekosistem sungai dengan membuang sampah',
        'Mengutamakan kepentingan pribadi di atas warga lain',
        'Menunjukkan kekuatan fisik agar dipuji tetangga'
      ],
      correctIndex: 0,
      explanation: 'Membersihkan sungai bersama menjaga kelestarian air, mencegah banjir, dan menjaga kerukunan warga.',
      illustrationType: 'pai-asmaul',
      photo: P.jagaSungai
    },
    {
      id: 61,
      chapterId: 3,
      question: 'Saat diadakan pentas seni budaya Nusantara di sekolah, Rudi menyaksikan pertunjukan tarian daerah teman dari provinsi lain. Sikap Rudi sebaiknya ...',
      options: [
        'Menonton dengan antusias dan memberikan tepuk tangan sebagai tanda menghargai budaya daerah',
        'Meninggalkan ruangan sambil mengejek pakaian adatnya',
        'Mengobrol keras agar suara musik tarian tidak terdengar',
        'Menganggap budaya daerahnya sendiri yang paling bagus dan budaya lain jelek'
      ],
      correctIndex: 0,
      explanation: 'Mengapresiasi seni dan budaya daerah lain mempererat persatuan dan menumbuhkan rasa saling menghargai.',
      illustrationType: 'pai-asmaul',
      photo: P.alamCiptaan
    },
    {
      id: 62,
      chapterId: 3,
      question: 'Apabila dua teman di kelas sedang berselisih paham saat diskusi kelompok, peran anak muslim yang menjaga kerukunan adalah ...',
      options: [
        'Menjadi penengah yang mendamaikan keduanya dengan kata-kata lembut',
        'Ikut memanas-manasi agar pertengkaran makin ramai',
        'Merekam pertengkaran mereka untuk ditertawakan',
        'Memihak salah satu teman tanpa mencari tahu masalahnya'
      ],
      correctIndex: 0,
      explanation: 'Mendamaikan saudara yang berselisih (islah) merupakan perbuatan mulia untuk menjaga kerukunan.',
      illustrationType: 'pai-asmaul',
      photo: P.khalifahGotongRoyong
    },
    {
      id: 63,
      chapterId: 3,
      question: 'Mengapa manusia dipilih Allah Swt. menjadi khalifah di bumi dibandingkan makhluk lain?',
      options: [
        'Karena manusia dikaruniai akal, hati nurani, dan ilmu pengetahuan untuk mengelola bumi dengan bijak',
        'Karena tubuh manusia paling besar di antara seluruh hewan',
        'Karena manusia bebas melakukan apa saja tanpa aturan agama',
        'Karena manusia bisa terbang melintasi angkasa'
      ],
      correctIndex: 0,
      explanation: 'Allah menganugerahkan akal dan pengetahuan kepada manusia sehingga mampu membedakan baik-buruk dan mengelola bumi.',
      illustrationType: 'pai-asmaul',
      photo: P.alamCiptaan
    },
    {
      id: 64,
      chapterId: 3,
      question: 'Dalam ajaran Islam, nilai toleransi dan persaudaraan antarsesama tidak berlaku pada kerja sama untuk perbuatan ...',
      options: [
        'Keburukan, kejahatan, dan perusakan lingkungan',
        'Kerja bakti membersihkan jalan kampung',
        'Membantu korban bencana alam bersama warga',
        'Berbagi makanan kepada tetangga yang membutuhkan'
      ],
      correctIndex: 0,
      explanation: 'Kita diperintahkan tolong-menolong dalam kebaikan dan takwa, serta dilarang bekerja sama dalam dosa dan permusuhan.',
      illustrationType: 'pai-asmaul',
      photo: P.jagaSungai
    },
    {
      id: 65,
      chapterId: 3,
      question: 'Manfaat menjaga kerukunan dan toleransi di lingkungan tempat tinggal adalah ...',
      options: [
        'Lingkungan terasa aman, damai, saling membantu, dan jauh dari pertengkaran',
        'Tetangga menjadi saling curiga satu sama lain',
        'Kegiatan gotong royong tidak dapat berjalan lagi',
        'Warga tidak berani keluar rumah pada siang hari'
      ],
      correctIndex: 0,
      explanation: 'Kerukunan membuat suasana bertetangga aman, nyaman, penuh persaudaraan, dan mudah bekerja sama.',
      illustrationType: 'pai-asmaul',
      photo: P.toleransiIstiqlalKatedral
    },
    {
      id: 66,
      chapterId: 3,
      question: 'Salah satu cara menjaga kerukunan saat berbicara dengan teman dari beragam suku bangsa adalah ...',
      options: [
        'Menggunakan bahasa Indonesia yang baik dan santun serta tidak menyinggung perasaan',
        'Membicarakan kejelekan teman di belakangnya',
        'Memakai kata-kata kasar ketika sedang marah',
        'Memotong pembicaraan teman yang sedang berpendapat'
      ],
      correctIndex: 0,
      explanation: 'Bertutur kata santun dan menggunakan bahasa persatuan menjaga keharmonisan dalam pergaulan.',
      illustrationType: 'pai-asmaul',
      photo: P.istiqlalExterior
    },
    {
      id: 67,
      chapterId: 3,
      question: 'Bentuk nyata tugas khalifah dalam menjaga ciptaan Allah di sekolah dapat dilakukan siswa dengan cara ...',
      options: [
        'Membuang sampah pada tempatnya, merawat tanaman kelas, dan hemat listrik/air',
        'Mencoret-coret tembok ruang kelas',
        'Memetik bunga di taman sekolah hingga rusak',
        'Membiarkan kipas angin dan lampu menyala saat kelas sudah kosong'
      ],
      correctIndex: 0,
      explanation: 'Menjaga kebersihan, merawat tanaman, serta menghemat energi adalah langkah konkret siswa sebagai khalifah.',
      illustrationType: 'pai-asmaul',
      photo: P.alamCiptaan
    },
    {
      id: 68,
      chapterId: 3,
      question: 'Jika ada tetangga yang berbeda keyakinan sedang tertimpa musibah sakit atau banjir, sikap seorang muslim yang penuh kasih sayang adalah ...',
      options: [
        'Segera membantu dan menjenguknya dengan tulus sebagai wujud persaudaraan sesama manusia',
        'Mengabaikannya karena berbeda agama',
        'Menunggu orang lain saja yang membantu',
        'Merasa senang melihat tetangga mendapat kesulitan'
      ],
      correctIndex: 0,
      explanation: 'Islam mengajarkan kasih sayang dan saling menolong sesama manusia (ukhuwah insaniyah) tanpa membeda-bedakan agama.',
      illustrationType: 'pai-asmaul',
      photo: P.khalifahGotongRoyong
    },
    {
      id: 69,
      chapterId: 3,
      question: 'Masjid Istiqlal yang merupakan masjid terbesar di Asia Tenggara dirancang oleh arsitek beragama Kristen bernama Frederich Silaban. Fakta sejarah ini mengajarkan kita tentang ...',
      options: [
        'Kebersamaan, kerja sama kebangsaan, dan saling menghargai perbedaan di Indonesia',
        'Pentingnya bekerja sendiri tanpa melibatkan orang lain',
        'Perbedaan agama menghalangi persatuan bangsa',
        'Karya seni tidak perlu dihargai'
      ],
      correctIndex: 0,
      explanation: 'Sejarah pembangunan Masjid Istiqlal mencerminkan semangat toleransi, gotong royong, dan persatuan bangsa Indonesia.',
      illustrationType: 'pai-asmaul',
      photo: P.heroIstiqlal
    },
    {
      id: 70,
      chapterId: 3,
      question: 'Apa akibat yang ditimbulkan apabila manusia mengabaikan tugasnya sebagai khalifah dan serakah terhadap alam?',
      options: [
        'Terjadi kerusakan lingkungan seperti banjir, tanah longsor, dan pencemaran sungai',
        'Hutan menjadi semakin rimbun dan bersih',
        'Air sungai menjadi jernih dengan sendirinya',
        'Udara kota menjadi semakin sejuk tanpa polusi'
      ],
      correctIndex: 0,
      explanation: 'Ketika manusia merusak alam dan membuang sampah sembarangan, bencana seperti banjir dan pencemaran akan merugikan semua makhluk.',
      illustrationType: 'pai-asmaul',
      photo: P.jagaSungai
    },
    {
      id: 71,
      chapterId: 3,
      question: 'Kalimat yang paling tepat menggambarkan hubungan antara toleransi dan persatuan adalah ...',
      options: [
        'Dengan sikap saling menghargai perbedaan, persatuan dan kedamaian masyarakat menjadi kuat',
        'Toleransi membuat setiap orang bertengkar lebih sering',
        'Persatuan hanya bisa tercapai jika semua orang memiliki hobi yang persis sama',
        'Menghargai teman berbeda budaya tidak berpengaruh pada kerukunan'
      ],
      correctIndex: 0,
      explanation: 'Toleransi adalah fondasi utama yang menjaga persatuan di tengah masyarakat Indonesia yang beragam.',
      illustrationType: 'pai-asmaul',
      photo: P.toleransiIstiqlalKatedral
    },
    {
      id: 72,
      chapterId: 3,
      question: 'Dalam musyawarah pemilihan ketua kelas 5, calon yang terpilih berbeda dengan pilihanmu. Sikap menghargai perbedaan yang benar adalah ...',
      options: [
        'Menerima keputusan bersama dengan lapang dada dan mendukung program ketua kelas terpilih',
        'Menolak bekerja sama selama satu tahun pelajaran',
        'Mengejek teman-teman yang memilih calon tersebut',
        'Keluar dari ruang kelas sebelum musyawarah selesai'
      ],
      correctIndex: 0,
      explanation: 'Menerima hasil musyawarah dengan lapang dada adalah contoh sikap dewasa, toleran, dan menjaga kerukunan.',
      illustrationType: 'pai-asmaul',
      photo: P.istiqlalExterior
    },

    // ==================== BAB 4: ZAKAT, INFAK, DAN SEDEKAH (73-96) ====================
    {
      id: 73,
      chapterId: 4,
      question: 'Zakat yang wajib ditunaikan setiap jiwa muslim pada bulan Ramadan hingga sebelum salat Idulfitri untuk menyucikan diri disebut ...',
      options: ['Zakat Fitrah', 'Infak harian', 'Sedekah senyuman', 'Hadiah ulang tahun'],
      correctIndex: 0,
      explanation: 'Zakat Fitrah wajib dikeluarkan setiap muslim yang mampu sejak awal Ramadan hingga sebelum pelaksanaan salat Idulfitri.',
      illustrationType: 'pai-asmaul',
      photo: P.berasZakat
    },
    {
      id: 74,
      chapterId: 4,
      question: 'Menurut ketentuan syariat yang berlaku di Indonesia, besaran takaran Zakat Fitrah berupa beras atau makanan pokok adalah sebanyak ... per jiwa.',
      options: [
        '2,5 kg atau 3,5 liter (1 sha\')',
        '1 kg atau 1 liter',
        '10 kg atau 15 liter',
        '0,5 kg atau 0,5 liter'
      ],
      correctIndex: 0,
      explanation: 'Takaran Zakat Fitrah per jiwa adalah 1 sha\', yang setara dengan sekitar 2,5 kg atau 3,5 liter beras/makanan pokok.',
      illustrationType: 'pai-asmaul',
      photo: P.takaranZakatGanta
    },
    {
      id: 75,
      chapterId: 4,
      question: 'Orang yang berkewajiban mengeluarkan atau membayar zakat disebut ...',
      options: ['Muzakki', 'Mustahiq', 'Amil', 'Mualaf'],
      correctIndex: 0,
      explanation: 'Pemberi zakat disebut Muzakki, sedangkan penerima zakat disebut Mustahiq.',
      illustrationType: 'pai-asmaul',
      photo: P.kotakInfak
    },
    {
      id: 76,
      chapterId: 4,
      question: 'Golongan orang yang berhak menerima zakat (Mustahiq) menurut Al-Qur\'an berjumlah ... golongan.',
      options: ['8 golongan', '4 golongan', '3 golongan', '12 golongan'],
      correctIndex: 0,
      explanation: 'Ada 8 golongan penerima zakat (asnaf): fakir, miskin, amil, mualaf, riqab, garim, fisabilillah, dan ibnu sabil.',
      illustrationType: 'pai-asmaul',
      photo: P.berasZakat
    },
    {
      id: 77,
      chapterId: 4,
      question: 'Waktu yang paling utama untuk menyerahkan Zakat Fitrah adalah ...',
      options: [
        'Menjelang akhir Ramadan hingga sebelum salat Idulfitri dilaksanakan',
        'Setelah selesai seluruh rangkaian salat Idulfitri',
        'Pada bulan Syawal setelah hari raya selesai',
        'Hanya pada bulan Muharram'
      ],
      correctIndex: 0,
      explanation: 'Zakat Fitrah ditunaikan pada bulan Ramadan dan paling lambat sebelum salat Idulfitri agar mustahiq bisa merayakan Idulfitri dengan gembira.',
      illustrationType: 'pai-asmaul',
      photo: P.berasZakat
    },
    {
      id: 78,
      chapterId: 4,
      question: 'Pengertian dari "Infak" adalah ...',
      options: [
        'Mengeluarkan sebagian harta/materi untuk kepentingan di jalan Allah secara sukarela sesuai kemampuan',
        'Kewajiban mengeluarkan 2,5 kg beras menjelang Idulfitri saja',
        'Pinjaman uang yang wajib dikembalikan beserta tambahannya',
        'Hadiah yang diberikan agar dipuji teman sekelas'
      ],
      correctIndex: 0,
      explanation: 'Infak adalah mengeluarkan sebagian harta di jalan Allah Swt. tanpa dibatasi takaran dan waktu tertentu.',
      illustrationType: 'pai-asmaul',
      photo: P.kotakInfak
    },
    {
      id: 79,
      chapterId: 4,
      question: 'Pemberian sukarela kepada sesama untuk mengharap rida Allah Swt., yang cakupannya paling luas meliputi harta, tenaga, ilmu, hingga senyuman tulus disebut ...',
      options: ['Sedekah', 'Zakat Fitrah', 'Jual beli', 'Utang piutang'],
      correctIndex: 0,
      explanation: 'Sedekah memiliki makna paling luas: tidak hanya berupa uang atau barang, tetapi juga senyuman ramah, tenaga, atau nasihat baik.',
      illustrationType: 'pai-asmaul',
      photo: P.khalifahGotongRoyong
    },
    {
      id: 80,
      chapterId: 4,
      question: 'Perbedaan utama antara Zakat Fitrah dan Infak/Sedekah dari segi hukum pelaksanaannya adalah ...',
      options: [
        'Zakat Fitrah hukumnya wajib bagi yang mampu, sedangkan infak dan sedekah umumnya bersifat sunah/sukarela',
        'Zakat Fitrah hanya berupa senyuman, sedangkan infak wajib berupa beras',
        'Infak wajib dilakukan setahun sekali sebelum Idulfitri',
        'Sedekah hanya boleh dilakukan oleh orang dewasa saja'
      ],
      correctIndex: 0,
      explanation: 'Zakat Fitrah berhukum wajib dengan takaran dan waktu tertentu, sedangkan infak dan sedekah berhukum sunah serta waktunya bebas.',
      illustrationType: 'pai-asmaul',
      photo: P.berasZakat
    },
    {
      id: 81,
      chapterId: 4,
      question: 'Perbedaan antara Infak dan Sedekah yang tepat adalah ...',
      options: [
        'Infak selalu berupa harta/materi, sedangkan sedekah bisa berupa materi maupun nonmateri (tenaga, ilmu, senyuman)',
        'Infak tidak memerlukan keikhlasan, sedangkan sedekah wajib ikhlas',
        'Sedekah hanya diberikan kepada keluarga sendiri',
        'Infak hanya boleh berbentuk makanan pokok'
      ],
      correctIndex: 0,
      explanation: 'Infak berbentuk harta benda/materi, sedangkan sedekah meliputi harta maupun kebaikan nonmateri seperti senyum dan bantuan tenaga.',
      illustrationType: 'pai-asmaul',
      photo: P.kotakInfak
    },
    {
      id: 82,
      chapterId: 4,
      question: 'Apa saja contoh sedekah nonmateri (bukan berupa uang) yang mudah dilakukan anak kelas 5 SD setiap hari?',
      options: [
        'Tersenyum ramah, membantu ibu merapikan rumah, dan menyingkirkan batu atau duri dari jalan',
        'Membeli mainan baru untuk diri sendiri',
        'Menyembunyikan kotak pensil teman',
        'Tidur seharian di akhir pekan'
      ],
      correctIndex: 0,
      explanation: 'Senyuman tulus, menolong orang lain, serta menyingkirkan gangguan di jalan merupakan sedekah nonmateri yang dicontohkan Rasulullah saw.',
      illustrationType: 'pai-asmaul',
      photo: P.khalifahGotongRoyong
    },
    {
      id: 83,
      chapterId: 4,
      question: 'Panitia atau petugas resmi yang bertugas mengumpulkan, mencatat, dan menyalurkan zakat (seperti BAZNAS atau UPZ masjid) disebut ...',
      options: ['Amil', 'Muzakki', 'Fakir', 'Mualaf'],
      correctIndex: 0,
      explanation: 'Amil adalah petugas yang mengurus pengumpulan dan penyaluran zakat kepada para mustahiq secara amanah.',
      illustrationType: 'pai-asmaul',
      photo: P.kotakInfak
    },
    {
      id: 84,
      chapterId: 4,
      question: 'Orang yang baru masuk memeluk agama Islam dan berhak mendapat perhatian serta bantuan zakat disebut ...',
      options: ['Mualaf', 'Amil', 'Ibnu Sabil', 'Garim'],
      correctIndex: 0,
      explanation: 'Mualaf adalah salah satu dari 8 golongan penerima zakat, yaitu orang yang baru masuk Islam untuk menguatkan hatinya.',
      illustrationType: 'pai-asmaul',
      photo: P.heroIstiqlal
    },
    {
      id: 85,
      chapterId: 4,
      question: 'Dalam gambar tradisional masyarakat Indonesia di Bima, "Ganta" digunakan sebagai wadah untuk ...',
      options: [
        'Menakar beras saat menunaikan zakat fitrah',
        'Menyimpan buku pelajaran di ruang kelas',
        'Tempat menanam bunga di halaman',
        'Memasak air minum di dapur'
      ],
      correctIndex: 0,
      explanation: 'Ganta adalah alat penakar tradisional dari Bima yang dipakai masyarakat untuk mengukur beras zakat fitrah.',
      illustrationType: 'pai-asmaul',
      photo: P.takaranZakatGanta
    },
    {
      id: 86,
      chapterId: 4,
      question: 'Agar amal infak dan sedekah kita diterima oleh Allah Swt. dan berpahala besar, syarat hati yang paling utama adalah ...',
      options: [
        'Ikhlas semata-mata mengharap rida Allah Swt.',
        'Meminta teman memuji pemberian kita di depan kelas',
        'Mengungkit-ungkit pemberian kepada penerimanya',
        'Memberikan barang yang sudah rusak dan tidak layak pakai'
      ],
      correctIndex: 0,
      explanation: 'Keikhlasan adalah kunci diterimanya amal; jangan mengungkit pemberian atau mengharap pujian manusia.',
      illustrationType: 'pai-asmaul',
      photo: P.kotakInfak
    },
    {
      id: 87,
      chapterId: 4,
      question: 'Setiap hari Jumat di sekolah, Nabila menyisihkan sebagian uang jajannya untuk dimasukkan ke kotak amal kelas guna membantu teman yang sakit. Perbuatan Nabila termasuk ...',
      options: ['Infak / Sedekah', 'Zakat Fitrah', 'Bayar pajak', 'Ganti rugi'],
      correctIndex: 0,
      explanation: 'Menyisihkan sebagian uang jajan untuk kebaikan bersama atau membantu teman merupakan contoh nyata infak dan sedekah.',
      illustrationType: 'pai-asmaul',
      photo: P.kotakInfak
    },
    {
      id: 88,
      chapterId: 4,
      question: 'Manfaat utama menunaikan Zakat Fitrah bagi seorang muslim yang baru menyelesaikan ibadah puasa Ramadan adalah ...',
      options: [
        'Menyucikan jiwa dari kekurangan saat berpuasa dan membahagiakan kaum fakir miskin di hari raya',
        'Agar dikenal sebagai keluarga paling kaya di kampung',
        'Supaya mendapat hadiah balik dari tetangga',
        'Mengurangi jumlah beras yang harus dimasak'
      ],
      correctIndex: 0,
      explanation: 'Zakat Fitrah menyucikan jiwa orang yang berpuasa sekaligus memberi kecukupan pangan bagi fakir miskin saat Idulfitri.',
      illustrationType: 'pai-asmaul',
      photo: P.berasZakat
    },
    {
      id: 89,
      chapterId: 4,
      question: 'Apa hikmah atau manfaat sosial dari kebiasaan berbagi dan bersedekah di masyarakat?',
      options: [
        'Menghilangkan sifat kikir, mempererat kasih sayang antarwarga, dan meringankan beban kaum duafa',
        'Membuat harta kekayaan seseorang langsung habis dalam sekejap',
        'Menimbulkan jarak antara orang kaya dan orang miskin',
        'Mengurangi semangat bekerja keras'
      ],
      correctIndex: 0,
      explanation: 'Berbagi melatih empati, menumbuhkan rasa syukur, menjauhkan sifat pelit, dan mempererat persaudaraan di masyarakat.',
      illustrationType: 'pai-asmaul',
      photo: P.khalifahGotongRoyong
    },
    {
      id: 90,
      chapterId: 4,
      question: 'Salah satu bukti keikhlasan seseorang setelah memberikan bantuan sedekah kepada anak yatim atau fakir miskin adalah ...',
      options: [
        'Tidak mengungkit-ungkit pemberian tersebut dan tidak menyakiti perasaan penerima',
        'Selalu mengingatkan penerimanya agar membalas budi',
        'Menyesali uang jajan yang sudah diberikan',
        'Menceritakan kebaikan diri berulang kali supaya dipuji'
      ],
      correctIndex: 0,
      explanation: 'Pemberian yang ikhlas dilakukan dengan hati tulus, menjaga kehormatan penerima, dan tidak mengungkit-ungkitnya.',
      illustrationType: 'pai-asmaul',
      photo: P.kotakInfak
    },
    {
      id: 91,
      chapterId: 4,
      question: 'Golongan penerima zakat yang disebut "Fakir" adalah orang yang ...',
      options: [
        'Hampir tidak memiliki harta dan tidak mampu mencukupi kebutuhan pokok hidupnya',
        'Memiliki kelebihan harta yang sangat banyak',
        'Bertugas mencatat laporan keuangan zakat masjid',
        'Sedang berlibur ke luar negeri'
      ],
      correctIndex: 0,
      explanation: 'Fakir adalah golongan pertama mustahiq yang tidak memiliki harta atau penghasilan memadai untuk kebutuhan pokoknya.',
      illustrationType: 'pai-asmaul',
      photo: P.berasZakat
    },
    {
      id: 92,
      chapterId: 4,
      question: 'Jika dalam satu keluarga muslim terdapat 4 orang anggota keluarga (ayah, ibu, kakak, dan adik), maka total beras Zakat Fitrah yang wajib dikeluarkan (2,5 kg per jiwa) adalah ...',
      options: ['10 kg beras', '5 kg beras', '7,5 kg beras', '2,5 kg beras'],
      correctIndex: 0,
      explanation: '4 jiwa × 2,5 kg beras = 10 kg beras untuk seluruh anggota keluarga.',
      illustrationType: 'pai-asmaul',
      photo: P.berasZakat
    },
    {
      id: 93,
      chapterId: 4,
      question: 'Beras atau makanan pokok yang digunakan untuk membayar Zakat Fitrah sebaiknya memiliki kualitas yang ...',
      options: [
        'Layak dimakan, bersih, dan sama seperti yang biasa kita konsumsi sehari-hari',
        'Sudah berkutu dan tidak bisa dimasak lagi',
        'Paling murah meskipun berbau apek',
        'Dicampur dengan pasir atau batu kecil'
      ],
      correctIndex: 0,
      explanation: 'Berikanlah zakat dan sedekah dari makanan atau harta yang baik dan layak konsumsi sesuai yang kita makan sehari-hari.',
      illustrationType: 'pai-asmaul',
      photo: P.berasZakat
    },
    {
      id: 94,
      chapterId: 4,
      question: 'Bagaimana sikap yang benar apabila melihat teman yang belum punya cukup uang saku saat istirahat di kantin?',
      options: [
        'Berbagi makanan dengannya secara ramah tanpa membuatnya malu',
        'Memamerkan makanan enak di depannya saja',
        'Menertawakan isi kotak bekalnya yang sederhana',
        'Membeli lebih banyak makanan lalu menyembunyikannya'
      ],
      correctIndex: 0,
      explanation: 'Berbagi makanan dengan tulus menjaga perasaan teman dan melatih kepedulian sosial sejak dini.',
      illustrationType: 'pai-asmaul',
      photo: P.khalifahGotongRoyong
    },
    {
      id: 95,
      chapterId: 4,
      question: 'Di antara pilihan berikut, manakah yang termasuk "Ibnu Sabil" dalam daftar 8 golongan penerima zakat?',
      options: [
        'Musafir (orang dalam perjalanan baik) yang kehabisan bekal',
        'Pemilik gedung besar yang menyewakan toko',
        'Siswa yang malas mengerjakan PR',
        'Pedagang yang memperoleh keuntungan besar'
      ],
      correctIndex: 0,
      explanation: 'Ibnu Sabil adalah musafir atau orang dalam perjalanan bukan untuk maksiat yang kehabisan bekal.',
      illustrationType: 'pai-asmaul',
      photo: P.istiqlalExterior
    },
    {
      id: 96,
      chapterId: 4,
      question: 'Janji Allah Swt. bagi hamba-Nya yang rajin bersedekah dan berinfak dengan ikhlas adalah ...',
      options: [
        'Hartanya tidak akan berkurang nilainya, melainkan diberkahi dan diganti dengan kebaikan berlipat',
        'Teman-temannya akan menjauhinya',
        'Hatinya menjadi gelisah dan selalu takut miskin',
        'Pahala salatnya menjadi berkurang'
      ],
      correctIndex: 0,
      explanation: 'Sedekah tidak pernah mengurangi harta; Allah Swt. melimpahkan keberkahan, ketenangan hati, dan balasan berlipat ganda.',
      illustrationType: 'pai-asmaul',
      photo: P.kotakInfak
    },

    // ==================== BAB 5: SEJARAH NABI MUHAMMAD SAW. (97-120) ====================
    {
      id: 97,
      chapterId: 5,
      question: 'Perjanjian damai antara Nabi Muhammad saw. (kaum Muslimin Madinah) dan kaum kafir Quraisy Makkah pada tahun 6 Hijriah dikenal dengan nama ...',
      options: [
        'Perjanjian Hudaibiyah',
        'Piagam Madinah',
        'Perang Badar',
        'Peristiwa Isra Mikraj'
      ],
      correctIndex: 0,
      explanation: 'Pada tahun 6 H di Lembah Hudaibiyah disepakati Perjanjian Hudaibiyah antara kaum Muslimin dan kaum Quraisy.',
      illustrationType: 'pai-asmaul',
      photo: P.hudaibiyahMosque
    },
    {
      id: 98,
      chapterId: 5,
      question: 'Tujuan awal rombongan Nabi Muhammad saw. berangkat dari Madinah menuju Makkah pada tahun 6 H sebelum terjadinya Perjanjian Hudaibiyah adalah ...',
      options: [
        'Melaksanakan ibadah umrah dengan damai tanpa berniat berperang',
        'Menyerang penduduk Kota Makkah secara tiba-tiba',
        'Membuka pasar perdagangan baru di Hudaibiyah',
        'Membangun benteng pertahanan di gunung'
      ],
      correctIndex: 0,
      explanation: 'Nabi Muhammad saw. dan sekitar 1.400 sahabat berangkat dalam keadaan berihram dengan niat suci menunaikan umrah secara damai.',
      illustrationType: 'pai-asmaul',
      photo: P.hudaibiyahMosque
    },
    {
      id: 99,
      chapterId: 5,
      question: 'Salah satu isi pokok Perjanjian Hudaibiyah antara kaum Muslimin dan kaum Quraisy adalah ...',
      options: [
        'Gencatan senjata (tidak saling menyerang) selama 10 tahun',
        'Kaum Muslimin dilarang beribadah di Madinah selamanya',
        'Perang besar harus dimulai keesokan harinya',
        'Seluruh penduduk Makkah wajib pindah ke Madinah'
      ],
      correctIndex: 0,
      explanation: 'Perjanjian Hudaibiyah menetapkan gencatan senjata selama 10 tahun serta izin bagi kaum Muslimin untuk berumrah pada tahun berikutnya.',
      illustrationType: 'pai-asmaul',
      photo: P.hudaibiyahMosque
    },
    {
      id: 100,
      chapterId: 5,
      question: 'Manfaat besar yang dirasakan umat Islam setelah disepakatinya Perjanjian Hudaibiyah adalah ...',
      options: [
        'Suasana damai membuat dakwah Islam berkembang pesat dan banyak orang masuk Islam dengan sukarela',
        'Umat Islam terpaksa berhenti mengajarkan Al-Qur\'an',
        'Jumlah sahabat Nabi menjadi semakin sedikit',
        'Kaum Quraisy semakin sering menyerang Kota Madinah'
      ],
      correctIndex: 0,
      explanation: 'Perjanjian Hudaibiyah menciptakan kedamaian sehingga dakwah Islam menyebar luas hingga keluar Jazirah Arab dan banyak tokoh masuk Islam.',
      illustrationType: 'pai-asmaul',
      photo: P.masjidNabawi
    },
    {
      id: 101,
      chapterId: 5,
      question: 'Pada mulanya beberapa sahabat merasa isi Perjanjian Hudaibiyah terasa berat, namun Nabi Muhammad saw. tetap menyepakatinya karena beliau ...',
      options: [
        'Mengutamakan perdamaian, bijaksana, dan berpandangan jauh ke depan bagi dakwah Islam',
        'Takut menghadapi jumlah pasukan Quraisy',
        'Tidak peduli dengan kerinduan sahabat ke Makkah',
        'Ingin segera pulang karena lelah berjalan'
      ],
      correctIndex: 0,
      explanation: 'Keputusan bijaksana Rasulullah saw. mengutamakan perdamaian ternyata menjadi kemenangan besar yang membuka jalan menuju Fathu Makkah.',
      illustrationType: 'pai-asmaul',
      photo: P.hudaibiyahMosque
    },
    {
      id: 102,
      chapterId: 5,
      question: 'Arti dari peristiwa bersejarah "Fathu Makkah" secara bahasa adalah ...',
      options: [
        'Pembebasan atau penaklukan Kota Makkah secara damai',
        'Pembangunan pertama Masjidil Haram',
        'Perjalanan hijrah dari Makkah menuju Madinah',
        'Perjanjian dagang dengan penduduk Taif'
      ],
      correctIndex: 0,
      explanation: 'Fathu Makkah berarti pembebasan atau terbukanya Kota Makkah oleh kaum Muslimin pada bulan Ramadan tahun 8 Hijriah.',
      illustrationType: 'pai-asmaul',
      photo: P.kaabahMakkah
    },
    {
      id: 103,
      chapterId: 5,
      question: 'Sebab utama terjadinya peristiwa Fathu Makkah pada tahun 8 Hijriah adalah ...',
      options: [
        'Kaum Quraisy mengkhianati dan melanggar isi Perjanjian Hudaibiyah',
        'Nabi Muhammad saw. lupa terhadap isi perjanjian damai',
        'Penduduk Madinah kekurangan bahan makanan',
        'Kaum Muslimin ingin merusak bangunan Ka\'bah'
      ],
      correctIndex: 0,
      explanation: 'Kaum Quraisy melanggar gencatan senjata Perjanjian Hudaibiyah dengan membantu Bani Bakr menyerang Bani Khuza\'ah yang bersekutu dengan Nabi.',
      illustrationType: 'pai-asmaul',
      photo: P.kaabahMakkah
    },
    {
      id: 104,
      chapterId: 5,
      question: 'Peristiwa mulia Fathu Makkah terjadi pada bulan ... tahun 8 Hijriah.',
      options: ['Ramadan', 'Muharram', 'Safar', 'Rabiul Awal'],
      correctIndex: 0,
      explanation: 'Fathu Makkah terjadi pada bulan suci Ramadan tahun 8 H ketika sekitar 10.000 sahabat bergerak memasuki Makkah dengan damai.',
      illustrationType: 'pai-asmaul',
      photo: P.kaabahMakkah
    },
    {
      id: 105,
      chapterId: 5,
      question: 'Saat memimpin 10.000 pasukan menuju Makkah pada peristiwa Fathu Makkah, sikap yang diutamakan Nabi Muhammad saw. adalah ...',
      options: [
        'Masuk ke Kota Makkah secara damai dan menghindari pertumpahan darah',
        'Membalas dendam kepada seluruh warga Makkah',
        'Menghancurkan rumah-rumah penduduk yang tidak bersalah',
        'Melarang penduduk Makkah keluar dari kota selamanya'
      ],
      correctIndex: 0,
      explanation: 'Rasulullah saw. berpesan keras agar pasukan tidak menyerang siapa pun yang meletakkan senjata, menutup pintu rumah, atau berlindung di Masjidil Haram.',
      illustrationType: 'pai-asmaul',
      photo: P.kaabahMakkah
    },
    {
      id: 106,
      chapterId: 5,
      question: 'Dalam peristiwa Fathu Makkah, apa yang dilakukan Nabi Muhammad saw. di sekitar Ka\'bah?',
      options: [
        'Membersihkan sekitar 360 berhala dari Ka\'bah sehingga kembali menjadi tempat ibadah tauhid kepada Allah Swt.',
        'Membiarkan berhala tetap tersusun di dalam Ka\'bah',
        'Menutup Ka\'bah agar tidak bisa dikunjungi lagi',
        'Memindahkan bangunan Ka\'bah ke Kota Madinah'
      ],
      correctIndex: 0,
      explanation: 'Setiba di Masjidil Haram, Rasulullah saw. bertawaf dan membersihkan berhala-berhala di sekitar Ka\'bah.',
      illustrationType: 'pai-asmaul',
      photo: P.kaabahMakkah
    },
    {
      id: 107,
      chapterId: 5,
      question: 'Ketika penduduk Makkah berkumpul dengan rasa cemas menanti keputusan Nabi saat Fathu Makkah, sikap agung Rasulullah saw. adalah ...',
      options: [
        'Memaafkan seluruh kesalahan mereka dan bersabda, "Pergilah, kalian semua bebas!"',
        'Menghukum penjara semua tokoh Quraisy yang pernah memusuhinya',
        'Mengusir seluruh penduduk dari tanah kelahiran mereka',
        'Menuntut denda harta yang sangat berat'
      ],
      correctIndex: 0,
      explanation: 'Keteladanan luar biasa Rasulullah saw. pada Fathu Makkah adalah memberi pengampunan umum dengan kasih sayang.',
      illustrationType: 'pai-asmaul',
      photo: P.kaabahMakkah
    },
    {
      id: 108,
      chapterId: 5,
      question: 'Saat memasuki Kota Makkah dalam kemenangan Fathu Makkah, Nabi Muhammad saw. menundukkan kepala di atas tunggangannya sebagai wujud sifat ...',
      options: [
        'Rendah hati (tawaduk) dan syukur kepada Allah Swt.',
        'Sombong atas kemenangan besar',
        'Takut dan ragu-ragu',
        'Marah kepada para sahabat'
      ],
      correctIndex: 0,
      explanation: 'Meski memimpin kemenangan besar, Rasulullah saw. justru menundukkan kepala dengan sangat rendah hati (tawaduk) sebagai tanda syukur kepada Allah Swt.',
      illustrationType: 'pai-asmaul',
      photo: P.masjidNabawi
    },
    {
      id: 109,
      chapterId: 5,
      question: 'Arti dari sifat "rendah hati" (tawaduk) yang selalu dicontohkan Nabi Muhammad saw. adalah ...',
      options: [
        'Tidak menyombongkan diri meskipun memiliki kelebihan atau kedudukan tinggi serta menghormati sesama',
        'Merasa diri tidak berharga dan selalu putus asa',
        'Membanggakan prestasi di depan semua teman',
        'Memilih-milih teman hanya dari keluarga yang kaya'
      ],
      correctIndex: 0,
      explanation: 'Rendah hati (tawaduk) berarti bersikap santun, tidak sombong, dan tidak merendahkan orang lain meski memiliki kelebihan.',
      illustrationType: 'pai-asmaul',
      photo: P.masjidNabawi
    },
    {
      id: 110,
      chapterId: 5,
      question: 'Ketika Fathu Makkah berlangsung, siapa sahabat yang dipercaya Nabi Muhammad saw. mengumandangkan azan pertama dari atas Ka\'bah?',
      options: [
        'Bilal bin Rabah r.a.',
        'Abu Lahab',
        'Abu Jahal',
        'Musailamah'
      ],
      correctIndex: 0,
      explanation: 'Bilal bin Rabah r.a. mengumandangkan azan dari atas Ka\'bah saat Fathu Makkah, menandai kemenangan tauhid dan kesetaraan manusia.',
      illustrationType: 'pai-asmaul',
      photo: P.kaabahMakkah
    },
    {
      id: 111,
      chapterId: 5,
      question: 'Sikap Nabi Muhammad saw. terhadap kaum Quraisy dalam Perjanjian Hudaibiyah mengajarkan kita untuk selalu ...',
      options: [
        'Menepati janji yang sudah disepakati dan mengutamakan jalan damai',
        'Membatalkan janji secara sepihak jika merasa tidak untung',
        'Memulai pertengkaran sebelum berdiskusi',
        'Tidak mau mendengarkan pendapat orang lain'
      ],
      correctIndex: 0,
      explanation: 'Rasulullah saw. senantiasa menepati janji perjanjian dan tidak pernah mengkhianati kesepakatan.',
      illustrationType: 'pai-asmaul',
      photo: P.hudaibiyahMosque
    },
    {
      id: 112,
      chapterId: 5,
      question: 'Salah satu tokoh Quraisy yang masuk Islam dan mendapat jaminan keamanan jika penduduk Makkah berlindung di rumahnya saat Fathu Makkah adalah ...',
      options: [
        'Abu Sufyan',
        'Namrud',
        'Firaun',
        'Qarun'
      ],
      correctIndex: 0,
      explanation: 'Saat Fathu Makkah, siapa pun yang masuk ke rumah Abu Sufyan, menutup pintu rumahnya, atau masuk Masjidil Haram dijamin keselamatannya.',
      illustrationType: 'pai-asmaul',
      photo: P.kaabahMakkah
    },
    {
      id: 113,
      chapterId: 5,
      question: 'Bagaimana sikap Rasulullah saw. memperlakukan orang yang pernah menyakitinya sebelum Fathu Makkah terjadi?',
      options: [
        'Memaafkan mereka dengan tulus tanpa menyimpan dendam',
        'Membalas dengan hukuman yang lebih berat',
        'Mengasingkan mereka ke padang pasir',
        'Memutus seluruh hubungan persaudaraan'
      ],
      correctIndex: 0,
      explanation: 'Akhlak pemaaf Rasulullah saw. meluluhkan hati banyak penduduk Makkah sehingga mereka berbondong-bondong memeluk Islam.',
      illustrationType: 'pai-asmaul',
      photo: P.masjidNabawi
    },
    {
      id: 114,
      chapterId: 5,
      question: 'Manakah contoh penerapan akhlak rendah hati (tawaduk) di lingkungan sekolah kelas 5 SD?',
      options: [
        'Rafi meraih juara 1 lomba adzan, tetapi tetap ramah menyapa dan mau belajar bersama semua teman',
        'Rafi menolak berteman dengan siswa yang nilainya lebih rendah',
        'Rafi memamerkan pialanya sambil mengejek peserta lain',
        'Rafi tidak mau mengikuti piket kelas karena merasa paling hebat'
      ],
      correctIndex: 0,
      explanation: 'Tetap ramah, tidak menyombongkan prestasi, dan menghormati semua teman merupakan cerminan sikap rendah hati.',
      illustrationType: 'pai-asmaul',
      photo: P.khalifahGotongRoyong
    },
    {
      id: 115,
      chapterId: 5,
      question: 'Perbedaan antara "rendah hati" dan "rendah diri" yang perlu dipahami siswa adalah ...',
      options: [
        'Rendah hati adalah tidak sombong dan percaya diri dalam kebaikan, sedangkan rendah diri adalah merasa tidak mampu atau minder',
        'Rendah hati sama artinya dengan pemalas dan penakut',
        'Rendah diri adalah sikap terpuji yang disukai semua teman',
        'Rendah hati hanya dilakukan ketika sedang mendapat hukuman'
      ],
      correctIndex: 0,
      explanation: 'Islam menganjurkan sifat rendah hati (tawaduk), bukan rendah diri (minder/tidak percaya diri).',
      illustrationType: 'pai-asmaul',
      photo: P.masjidNabawi
    },
    {
      id: 116,
      chapterId: 5,
      question: 'Menurut Perjanjian Hudaibiyah, apabila ada pihak kaum Muslimin yang ingin melaksanakan umrah, kapan mereka diizinkan kembali memasuki Makkah?',
      options: [
        'Pada tahun berikutnya (tahun 7 H) selama tiga hari dengan damai',
        'Harus menunggu selama dua puluh tahun lagi',
        'Langsung pada malam hari setelah perjanjian ditandatangani',
        'Tidak diizinkan masuk Makkah sampai kapan pun'
      ],
      correctIndex: 0,
      explanation: 'Dalam Perjanjian Hudaibiyah disepakati kaum Muslimin menunda umrah tahun itu dan diperbolehkan menunaikannya tahun berikutnya selama 3 hari.',
      illustrationType: 'pai-asmaul',
      photo: P.hudaibiyahMosque
    },
    {
      id: 117,
      chapterId: 5,
      question: 'Dampak positif dari sikap pemaaf dan damai Rasulullah saw. saat peristiwa Fathu Makkah adalah ...',
      options: [
        'Penduduk Makkah tersentuh akhlak mulia Nabi dan berbondong-bondong masuk Islam dengan damai',
        'Kota Makkah menjadi sepi ditinggalkan penghuninya',
        'Perang saudara berlangsung selama bertahun-tahun',
        'Tidak ada lagi ibadah yang dilakukan di Masjidil Haram'
      ],
      correctIndex: 0,
      explanation: 'Kasih sayang dan pemaafan Nabi membuat masyarakat Makkah menerima Islam dengan sukarela tanpa paksaan.',
      illustrationType: 'pai-asmaul',
      photo: P.kaabahMakkah
    },
    {
      id: 118,
      chapterId: 5,
      question: 'Ketika sahabat tidak sengaja melakukan kesalahan kepada kita lalu meminta maaf, keteladanan Nabi Muhammad saw. mengajarkan kita untuk ...',
      options: [
        'Segera memaafkannya dengan tulus dan kembali berteman baik',
        'Mengingat-ingat kesalahannya selama berbulan-bulan',
        'Membalas perbuatannya agar terasa adil',
        'Menyebarkan kesalahannya ke kelas sebelah'
      ],
      correctIndex: 0,
      explanation: 'Menjadi pribadi pemaaf sebagaimana akhlak Rasulullah saw. mendatangkan ketenangan hati dan mempererat persahabatan.',
      illustrationType: 'pai-asmaul',
      photo: P.masjidNabawi
    },
    {
      id: 119,
      chapterId: 5,
      question: 'Kota yang menjadi pusat pemerintahan sekaligus tempat Masjid Nabawi sebelum dan sesudah Fathu Makkah adalah ...',
      options: ['Madinah', 'Kairo', 'Bagdad', 'Damaskus'],
      correctIndex: 0,
      explanation: 'Setelah Fathu Makkah, Nabi Muhammad saw. tetap menjadikan Madinah (tempat Masjid Nabawi) sebagai pusat pemerintahan dan dakwah.',
      illustrationType: 'pai-asmaul',
      photo: P.masjidNabawi
    },
    {
      id: 120,
      chapterId: 5,
      question: 'Urutan peristiwa sejarah perjuangan dakwah Rasulullah saw. yang benar adalah ...',
      options: [
        'Hijrah ke Madinah → Perjanjian Hudaibiyah (6 H) → Fathu Makkah (8 H)',
        'Fathu Makkah (8 H) → Perjanjian Hudaibiyah (6 H) → Hijrah ke Madinah',
        'Perjanjian Hudaibiyah (6 H) → Hijrah ke Madinah → Fathu Makkah (8 H)',
        'Fathu Makkah (8 H) → Hijrah ke Madinah → Perjanjian Hudaibiyah (6 H)'
      ],
      correctIndex: 0,
      explanation: 'Setelah hijrah ke Madinah, kaum Muslimin menyepakati Perjanjian Hudaibiyah pada tahun 6 H dan membebaskan Makkah (Fathu Makkah) pada tahun 8 H.',
      illustrationType: 'pai-asmaul',
      photo: P.kaabahMakkah
    }
  ];

  // Exact 50-item Kisi-Kisi PAI Kelas 5 Blueprint (35 PG + 10 Isian + 5 Uraian)
  const kisiKisiBlueprint = Object.freeze({
    pgPerChapter: 7,
    isianQuestions: Object.freeze([
      {
        number: 36,
        topic: 'Al-Qur\'an dan Al-Ma\'un',
        indicator: 'Menjelaskan riya',
        question: 'Melakukan ibadah atau perbuatan baik supaya dilihat dan dipuji oleh orang lain disebut sifat ...',
        answer: 'Riya',
        explanation: 'Dalam Surah Al-Ma\'un ayat 6 ("allazīna hum yurā\'ūn"), Allah mencela orang yang berbuat riya.',
        photo: P.sholatJamaah
      },
      {
        number: 37,
        topic: 'Al-Qur\'an dan Al-Ma\'un',
        indicator: 'Menjelaskan hukum bacaan mim sukun',
        question: 'Apabila ada mim sukun (مْ) bertemu dengan huruf ba (ب), maka hukum bacaannya disebut ...',
        answer: 'Ikhfa Syafawi',
        explanation: 'Ikhfa Syafawi dibaca samar di bibir dengan dengung 2 harakat.',
        photo: P.quranMushaf
      },
      {
        number: 38,
        topic: 'Asmaul Husna',
        indicator: 'Menyebutkan sifat Allah dan artinya (1)',
        question: 'Asmaul Husna "Al-Qawiyyu" artinya Allah Swt. Maha ...',
        answer: 'Maha Kuat',
        explanation: 'Kekuatan Allah Swt. sempurna dan tidak terbatas.',
        photo: P.kaligrafiAsmaulHusna
      },
      {
        number: 39,
        topic: 'Asmaul Husna',
        indicator: 'Menyebutkan sifat Allah dan artinya (2)',
        question: 'Allah Swt. berkuasa menghidupkan dan mematikan makhluk-Nya karena Dia memiliki sifat Al-Muhyi dan ...',
        answer: 'Al-Mumit (Maha Mematikan)',
        explanation: 'Al-Muhyi = Maha Menghidupkan; Al-Mumit = Maha Mematikan.',
        photo: P.alamCiptaan
      },
      {
        number: 40,
        topic: 'Toleransi',
        indicator: 'Menjelaskan sikap menghargai',
        question: 'Sikap saling menghormati dan menghargai perbedaan suku, budaya, serta agama agar hidup damai disebut ...',
        answer: 'Toleransi (Tasamuh)',
        explanation: 'Toleransi menjaga kerukunan di tengah keberagaman.',
        photo: P.toleransiIstiqlalKatedral
      },
      {
        number: 41,
        topic: 'Toleransi',
        indicator: 'Menjelaskan menjaga kerukunan',
        question: 'Ketika teman berbeda agama sedang beribadah, cara menjaga kerukunan adalah bersikap tenang dan tidak ... jalannya ibadahnya.',
        answer: 'Mengganggu',
        explanation: 'Tidak mengganggu ibadah orang lain adalah wujud nyata menjaga kerukunan.',
        photo: P.istiqlalExterior
      },
      {
        number: 42,
        topic: 'Zakat dan Sedekah',
        indicator: 'Menjelaskan zakat fitrah',
        question: 'Takaran wajib zakat fitrah berupa beras atau makanan pokok setiap jiwa adalah ... kg atau ... liter.',
        answer: '2,5 kg atau 3,5 liter (1 sha\')',
        explanation: 'Zakat fitrah ditunaikan di bulan Ramadan sebelum salat Idulfitri.',
        photo: P.berasZakat
      },
      {
        number: 43,
        topic: 'Zakat dan Sedekah',
        indicator: 'Menjelaskan keikhlasan',
        question: 'Syarat utama agar sedekah dan infak kita diterima Allah Swt. adalah memberi dengan hati yang ... tanpa mengungkit pemberian.',
        answer: 'Ikhlas',
        explanation: 'Ikhlas berarti beramal semata-mata mengharap rida Allah Swt.',
        photo: P.kotakInfak
      },
      {
        number: 44,
        topic: 'Akhlak Rasulullah',
        indicator: 'Menjelaskan sikap Nabi',
        question: 'Saat Fathu Makkah, Nabi Muhammad saw. menunjukkan akhlak mulia terhadap penduduk Makkah yang pernah memusuhinya dengan bersikap ...',
        answer: 'Pemaaf (dan penuh kasih sayang / damai)',
        explanation: 'Rasulullah saw. membebaskan penduduk Makkah tanpa dendam.',
        photo: P.kaabahMakkah
      },
      {
        number: 45,
        topic: 'Akhlak Rasulullah',
        indicator: 'Menjelaskan arti rendah hati',
        question: 'Sikap tidak menyombongkan diri meskipun memiliki kelebihan atau kedudukan tinggi dan tetap menghormati orang lain disebut ...',
        answer: 'Rendah hati (Tawaduk)',
        explanation: 'Tawaduk atau rendah hati selalu diteladankan Rasulullah saw.',
        photo: P.masjidNabawi
      }
    ]),
    uraianQuestions: Object.freeze([
      {
        number: 46,
        topic: 'Surah Al-Ma\'un',
        indicator: 'Menuliskan ayat pertama Surah Al-Ma\'un',
        question: 'Tuliskan bunyi ayat pertama Surah Al-Ma\'un beserta artinya!',
        answer: 'أَرَأَيْتَ الَّذِي يُكَذِّبُ بِالدِّينِ (Ara\'aitallażī yukażżibu bid-dīn) — Artinya: "Tahukah kamu (orang) yang mendustakan agama?"',
        photo: P.quranMushaf
      },
      {
        number: 47,
        topic: 'Asmaul Husna',
        indicator: 'Memberikan contoh meneladani Al-Qayyum',
        question: 'Berikan 2 contoh perilaku sehari-hari siswa kelas 5 SD yang meneladani Asmaul Husna Al-Qayyum (Maha Berdiri Sendiri)!',
        answer: '1) Merapikan tempat tidur dan menyiapkan perlengkapan sekolah secara mandiri; 2) Mengerjakan PR dan tugas belajar sendiri tanpa menyontek.',
        photo: P.kaligrafiAllah
      },
      {
        number: 48,
        topic: 'Toleransi',
        indicator: 'Memberikan contoh menghargai perbedaan suku dan budaya',
        question: 'Berikan 2 contoh sikap menghargai perbedaan suku dan budaya di lingkungan sekolah atau rumah!',
        answer: '1) Tidak mengejek logat bahasa, makanan khas, atau pakaian adat teman; 2) Bermain dan bekerja bakti bersama tanpa membeda-bedakan asal suku.',
        photo: P.khalifahGotongRoyong
      },
      {
        number: 49,
        topic: 'Sedekah',
        indicator: 'Menjelaskan manfaat berbagi',
        question: 'Jelaskan 3 manfaat berbagi dan bersedekah dengan ikhlas kepada sesama!',
        answer: '1) Meringankan beban fakir miskin dan anak yatim; 2) Menghilangkan sifat kikir serta melatih rasa syukur; 3) Mempererat kasih sayang dan persaudaraan antarwarga.',
        photo: P.kotakInfak
      },
      {
        number: 50,
        topic: 'Sejarah Islam',
        indicator: 'Menjelaskan pengertian Fathu Makkah',
        question: 'Jelaskan pengertian peristiwa Fathu Makkah serta sebab terjadinya!',
        answer: 'Fathu Makkah berarti pembebasan/penaklukan Kota Makkah secara damai oleh Nabi Muhammad saw. bersama kaum Muslimin pada bulan Ramadan tahun 8 H. Peristiwa ini terjadi karena kaum Quraisy melanggar isi Perjanjian Hudaibiyah.',
        photo: P.kaabahMakkah
      }
    ])
  });

  ns.subjects.pai = {
    id: 'pai',
    tabLabel: '🕌 PAI Kelas 5 (Agama Islam)',
    shortLabel: 'PAI Kelas 5',
    badgeText: '🕌 PAI Kelas 5 SD',
    heroTitle: 'Petualangan Kuis Pendidikan Agama Islam (PAI)',
    heroDescription: 'Lengkap sesuai <strong>Kisi-Kisi PAI Kelas 5</strong>! Menyajikan <strong>40 soal acak</strong> dari bank <strong>120 soal bergambar foto nyata</strong> (anti-ulang hingga 3 sesi) plus <strong>Mode Lembar Latihan 50 Soal Kisi-Kisi (35 PG + 10 Isian + 5 Uraian)</strong>.',
    heroImage: P.heroIstiqlal.src,
    heroAlt: 'Foto interior Masjid Istiqlal Jakarta sebagai ikon PAI Kelas 5 SD',
    mascotTip: 'Setiap soal PAI dilengkapi foto nyata resmi agar belajar makin seru dan mudah diingat!',
    themeColor: '#059669',
    accentColor: '#34D399',
    softBg: '#ECFDF5',
    rankPrefix: 'PAI Cilik',
    chaptersData: chapters,
    questionsData: questions,
    kisiKisiBlueprint
  };
})(window.PancasilaQuiz);
