export interface ZikrItem {
  id: string;
  title: string;
  arabic: string;
  latin: string;
  translation: string;
  count: number;
}

export const zikrData: ZikrItem[] = [
  {
    id: "istighfar",
    title: "Membaca Istighfar",
    arabic: "أَسْتَغْفِرُ اللهَ الْعَظِيْمَ الَّذِي لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ وَأَتُوبُ إِلَيْهِ",
    latin: "Astaghfirullahal 'azhim alladzi la ilaha illa huwal hayyul qoyyum wa atubu ilaih.",
    translation: "Aku memohon ampun kepada Allah Yang Maha Agung, yang tiada Tuhan selain Dia Yang Maha Hidup lagi Maha Berdiri Sendiri, dan aku bertaubat kepada-Nya.",
    count: 3
  },
  {
    id: "antas-salam",
    title: "Doa Keselamatan",
    arabic: "اللَّهُمَّ أَنْتَ السَّلاَمُ، وَمِنْكَ السَّلاَمُ، تَبَارَكْتَ يَا ذَا الْجَلاَلِ وَالإِكْرَامِ",
    latin: "Allahumma antas salam wa minkas salam tabarakta ya dzal jalali wal ikram.",
    translation: "Ya Allah, Engkaulah As-Salam (Yang selamat dari kejelekan-kejelekan, kekurangan-kekurangan dan kerusakan-kerusakan) dan dari-Mu as-salam (keselamatan), Maha Berkah Engkau Wahai Dzat Yang Maha Agung dan Maha Mulia.",
    count: 1
  },
  {
    id: "la-ilaha-illallah",
    title: "Tahlil & Doa Perlindungan",
    arabic: "لاَ إِلَهَ إِلاَّ اللهُ وَحْدَهُ لاَ شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، اللَّهُمَّ لاَ مَانِعَ لِمَا أَعْطَيْتَ، وَلاَ مُعْطِيَ لِمَا مَنَعْتَ، وَلاَ يَنْفَعُ ذَا الْجَدِّ مِنْكَ الْجَدُّ",
    latin: "Laa ilaha illallah wahdahu laa syarika lah, lahul mulku wa lahul hamdu wa huwa 'ala kulli syai-in qadir. Allahumma laa maani'a lima a'thaita, wa laa mu'thiya lima mana'ta, wa laa yanfa'u dzal jaddi minkal jad.",
    translation: "Tiada Tuhan yang berhak disembah selain Allah Semata, tiada sekutu bagi-Nya. Bagi-Nya kerajaan, bagi-Nya segala pujian. Dia-lah Yang Mahakuasa atas segala sesuatu. Ya Allah, tidak ada yang menghalangi apa yang Engkau berikan, dan tidak ada yang memberi apa yang Engkau halangi. Tidak berguna kekayaan dan kemuliaan itu bagi pemiliknya (selain iman dan amal shalihnya). Hanya dari-Mu kekayaan dan kemuliaan.",
    count: 1
  },
  {
    id: "tasbih",
    title: "Tasbih (Maha Suci Allah)",
    arabic: "سُبْحَانَ اللهِ",
    latin: "Subhanallah",
    translation: "Maha Suci Allah",
    count: 33
  },
  {
    id: "tahmid",
    title: "Tahmid (Segala Puji Bagi Allah)",
    arabic: "الْحَمْدُ لِلَّهِ",
    latin: "Alhamdulillah",
    translation: "Segala puji bagi Allah",
    count: 33
  },
  {
    id: "takbir",
    title: "Takbir (Allah Maha Besar)",
    arabic: "اللهُ أَكْبَرُ",
    latin: "Allahu Akbar",
    translation: "Allah Maha Besar",
    count: 33
  },
  {
    id: "tahlil-lengkap",
    title: "Penyempurna Zikr",
    arabic: "لاَ إِلَهَ إِلاَّ اللهُ وَحْدَهُ لاَ شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",
    latin: "Laa ilaha illallah wahdahu laa syarika lah, lahul mulku wa lahul hamdu wa huwa 'ala kulli syai-in qadir.",
    translation: "Tiada Tuhan yang berhak disembah selain Allah Semata, tiada sekutu bagi-Nya. Bagi-Nya kerajaan, bagi-Nya segala pujian. Dia-lah Yang Mahakuasa atas segala sesuatu.",
    count: 1
  },
  {
    id: "ayat-kursi",
    title: "Ayat Kursi",
    arabic: "اللَّهُ لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَنْ ذَا الَّذي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ",
    latin: "Allahu laa ilaha illa huwal hayyul qoyyum. Laa ta'khudzuhu sinatuw wa laa naum. Lahu maa fis samawati wa maa fil ardh. Man dzal ladzi yasyfa'u 'indahu illa bi idznih. Ya'lamu maa baina aidihim wa maa khalfahum. Wa laa yuhithuna bi syai-im min 'ilmihi illa bimaa syaa'. Wasi'a kursiyyuhus samawati wal ardh. Wa laa ya-uduhu hifzhuhumaa wa huwal 'aliyyul 'azhim.",
    translation: "Allah, tidak ada Tuhan (yang berhak disembah) melainkan Dia Yang Hidup kekal lagi terus menerus mengurus (makhluk-Nya); tidak mengantuk dan tidak tidur. Kepunyaan-Nya apa yang di langit dan di bumi. Tiada yang dapat memberi syafa'at di sisi Allah tanpa izin-Nya? Allah mengetahui apa-apa yang di hadapan mereka dan di belakang mereka, dan mereka tidak mengetahui apa-apa dari ilmu Allah melainkan apa yang dikehendaki-Nya. Kursi Allah meliputi langit dan bumi. Dan Allah tidak merasa berat memelihara keduanya, dan Allah Maha Tinggi lagi Maha Besar.",
    count: 1
  },
  {
    id: "doa-penutup",
    title: "Doa Penutup (Singkat)",
    arabic: "بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ. الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ. حَمْدًا يُوَافِي نِعَمَهُ وَيُكَافِئُ مَزِيدَهُ. يَا رَبَّنَا لَكَ الْحَمْدُ كَمَا يَنْبَغِي لِجَلَالِ وَجْهِكَ وَعَظِيمِ سُلْطَانِكَ. اللَّهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِ سَيِّدِنَا مُحَمَّدٍ. اَللَّهُمَّ اغْفِرْ لَنَا ذُنُوْبَنَا وَلِوَالِدِيْنَا وَارْحَمْهُمْ كَمَا رَبَّوْنَا صِغَارًا. رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ. وَصَلَّى اللهُ عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِهِ وَصَحْبِهِ وَسَلَّمَ. وَالْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ.",
    latin: "Bismillahirrahmanirrahim. Alhamdulillahi rabbil 'alamin. Hamdan yuwafi ni'amahu wa yukafi-u mazidah. Ya rabbana lakal hamdu kama yanbaghi lijalali wajhika wa 'azhimi sulthanik. Allahumma sholli 'ala sayyidina Muhammad wa 'ala aali sayyidina Muhammad. Allahummaghfir lana dzunubana wa liwalidina warhamhuma kama robbayana shigharo. Rabbana aatina fiddunya hasanah wa fil akhirati hasanah wa qina 'adzaban naar. Wa shollallahu 'ala sayyidina Muhammadin wa 'ala aalihi wa shohbihi wa sallam. Walhamdulillahi rabbil 'alamin.",
    translation: "Dengan nama Allah Yang Maha Pengasih lagi Maha Penyayang. Segala puji bagi Allah Tuhan semesta alam. Pujian yang sebanding dengan nikmat-nikmatNya dan menjamin tambahannya. Wahai Tuhan kami, bagi-Mu-lah segala puji, sebagaimana layak bagi keluhuran wajah-Mu dan keagungan kekuasaan-Mu. Ya Allah limpahkanlah shalawat kepada junjungan kami Nabi Muhammad dan keluarganya. Ya Allah ampunilah dosa-dosa kami dan dosa kedua orang tua kami, sayangilah mereka sebagaimana mereka menyayangi kami di waktu kecil. Ya Tuhan kami, berilah kami kebaikan di dunia dan kebaikan di akhirat dan peliharalah kami dari siksa neraka. Dan semoga Allah melimpahkan rahmat kepada junjungan kami Nabi Muhammad, keluarga dan sahabatnya. Dan segala puji bagi Allah Tuhan semesta alam.",
    count: 1
  }
];
