(function (ns) {
  'use strict';

  const PAI_PHOTOS = Object.freeze({
    heroIstiqlal: Object.freeze({
      src: 'assets/pai/images/hero-masjid-istiqlal.jpg',
      caption: 'Interior Masjid Istiqlal Jakarta — masjid negara kebanggaan umat Islam Indonesia.',
      sourceName: 'Wikimedia Commons (CC BY 4.0)',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Jakarta_-_Istiqlal_Mosque,_interior.jpg'
    }),
    quranMushaf: Object.freeze({
      src: 'assets/pai/images/bab1-quran-mushaf.jpg',
      caption: 'Mushaf Al-Qur\'an berwarna tajwid yang membantu membaca hukum bacaan dengan tepat.',
      sourceName: 'Wikimedia Commons (CC BY 2.5)',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Quran-Mus%27haf_Al_Tajweed.jpg'
    }),
    quranManuskrip: Object.freeze({
      src: 'assets/pai/images/bab1-quran-manuskrip.jpg',
      caption: 'Halaman mushaf Al-Qur\'an berhias kaligrafi indah sebagai pedoman hidup umat Islam.',
      sourceName: 'Wikimedia Commons (Public Domain)',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Two_pages_of_Quran_by_Yaqut_al-Musta%27simi.TIEM_507.jpg'
    }),
    sholatJamaah: Object.freeze({
      src: 'assets/pai/images/bab1-sholat-jamaah.jpg',
      caption: 'Suasana salat berjamaah dengan khusyuk dan tertib di dalam masjid.',
      sourceName: 'Wikimedia Commons (Public Domain)',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Prayer_in_Sabanci_Mosque_6643126.jpg'
    }),
    kaligrafiAsmaulHusna: Object.freeze({
      src: 'assets/pai/images/bab2-kaligrafi-asmaul-husna.jpg',
      caption: 'Kaligrafi Asmaul Husna pada mihrab masjid (termasuk lafal Al-Qawiyyu dan nama mulia Allah lainnya).',
      sourceName: 'Wikimedia Commons (CC0)',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Names_of_Allah_calligraphy_in_mihrab_of_a_mosque.jpg'
    }),
    kaligrafiAllah: Object.freeze({
      src: 'assets/pai/images/bab2-kaligrafi-allah.jpg',
      caption: 'Kaligrafi agung lafal Allah Swt. di langit-langit kubah masjid.',
      sourceName: 'Wikimedia Commons (CC BY-SA 4.0)',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Allah_calligraphy,_Istanbul,_%C3%87aml%C4%B1ca_dome.jpg'
    }),
    alamCiptaan: Object.freeze({
      src: 'assets/pai/images/bab2-alam-ciptaan.jpg',
      caption: 'Hamparan alam hijau yang subur — bukti kebesaran Allah Yang Maha Menghidupkan (Al-Muhyi).',
      sourceName: 'Wikimedia Commons (CC BY-SA 4.0)',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Tegalalang_Rice_Terraces.jpg'
    }),
    khalifahGotongRoyong: Object.freeze({
      src: 'assets/pai/images/bab3-khalifah-gotong-royong.jpg',
      caption: 'Warga bergotong royong saling membantu membangun lingkungan dengan rukun.',
      sourceName: 'Wikimedia Commons (CC BY-SA 4.0)',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Gotong_Royong,_Kerja_Tanpa_Pamrih.jpg'
    }),
    toleransiIstiqlalKatedral: Object.freeze({
      src: 'assets/pai/images/bab3-toleransi-istiqlal-katedral.jpg',
      caption: 'Masjid Istiqlal dan Gereja Katedral Jakarta berdiri berdampingan sebagai simbol toleransi di Indonesia.',
      sourceName: 'Wikimedia Commons (CC BY-SA 4.0)',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Religious_tolerance_of_Istiqlal_Mosque_and_Cathedral_Church.jpg'
    }),
    jagaSungai: Object.freeze({
      src: 'assets/pai/images/bab3-jaga-sungai.jpg',
      caption: 'Membersihkan sungai bersama — wujud tugas manusia sebagai khalifah yang menjaga kelestarian bumi.',
      sourceName: 'Wikimedia Commons (CC BY-SA 4.0)',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Gotong_Royong_Membersihkan_Sungai.jpg'
    }),
    istiqlalExterior: Object.freeze({
      src: 'assets/pai/images/bab3-masjid-istiqlal-exterior.jpg',
      caption: 'Tampak depan Masjid Istiqlal Jakarta sebagai pusat ibadah dan persaudaraan umat.',
      sourceName: 'Wikimedia Commons (CC BY-SA 4.0)',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Masjid_Istiqlal_Jakarta.jpg'
    }),
    berasZakat: Object.freeze({
      src: 'assets/pai/images/bab4-beras-zakat.jpg',
      caption: 'Beras sebagai makanan pokok untuk menunaikan zakat fitrah (2,5 kg atau 3,5 liter per jiwa).',
      sourceName: 'Wikimedia Commons (CC BY-SA 4.0)',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Uncooked_ST25_rice_on_bamboo_surface.jpg'
    }),
    takaranZakatGanta: Object.freeze({
      src: 'assets/pai/images/bab4-takaran-zakat-ganta.jpg',
      caption: 'Ganta — wadah penakar beras zakat fitrah tradisional di masyarakat Indonesia (Bima).',
      sourceName: 'Wikimedia Commons (CC BY 4.0)',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Ganta.jpg'
    }),
    kotakInfak: Object.freeze({
      src: 'assets/pai/images/bab4-kotak-infak.jpg',
      caption: 'Menunaikan zakat, infak, dan sedekah dengan penuh keikhlasan di masjid.',
      sourceName: 'Wikimedia Commons (CC0)',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Zakat_Donation_Box_in_Taipei_Mosque_20190519.jpg'
    }),
    hudaibiyahMosque: Object.freeze({
      src: 'assets/pai/images/bab5-hudaibiyah.jpg',
      caption: 'Masjid di kawasan Hudaibiyah, tempat bersejarah terjadinya Perjanjian Hudaibiyah tahun 6 H.',
      sourceName: 'Wikimedia Commons (CC BY-SA 3.0)',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Hudaibiyah_Mosque_-_panoramio.jpg'
    }),
    masjidNabawi: Object.freeze({
      src: 'assets/pai/images/bab5-masjid-nabawi.jpg',
      caption: 'Masjid Nabawi dan Kubah Hijau di Madinah — pusat dakwah dan keteladanan Rasulullah saw.',
      sourceName: 'Wikimedia Commons (CC0)',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Medium_shot_of_the_Green_Dome_at_The_Prophet%27s_Mosque_(Al_Masjid-e-Nabawi).jpg'
    }),
    kaabahMakkah: Object.freeze({
      src: 'assets/pai/images/bab5-kaabah-makkah.jpg',
      caption: 'Ka\'bah di Masjidil Haram Makkah — tujuan peristiwa mulia Fathu Makkah tahun 8 H.',
      sourceName: 'Wikimedia Commons (CC BY-SA 4.0)',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:The_Kaaba_during_Hajj_-_edited.jpg'
    })
  });

  function registerPaiIllustrations(registry) {
    const svgFrame = ns.services.createSvgFrame;
    registry
      .register('pai-quran', () => svgFrame('#D1FAE5', '#FEF3C7',
        '<rect x="44" y="28" width="92" height="66" rx="12" fill="#059669" stroke="#065F46" stroke-width="3"/>' +
        '<rect x="52" y="34" width="76" height="54" rx="8" fill="#FFFDF5"/>' +
        '<text x="90" y="62" text-anchor="middle" font-size="14" font-weight="900" fill="#065F46">AL-MA\'UN</text>'
      ))
      .register('pai-asmaul', () => svgFrame('#FEF3C7', '#E0F2FE',
        '<circle cx="90" cy="60" r="36" fill="#0284C7" stroke="#F59E0B" stroke-width="4"/>' +
        '<text x="90" y="65" text-anchor="middle" font-size="13" font-weight="900" fill="#FFF">ASMAUL HUSNA</text>'
      ));
  }

  ns.subjects.PAI_PHOTOS = PAI_PHOTOS;
  ns.subjects.registerPaiIllustrations = registerPaiIllustrations;
})(window.PancasilaQuiz);
