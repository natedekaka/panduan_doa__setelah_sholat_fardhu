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
    id: "istighfar-lengkap",
    title: "Istighfar (Lengkap)",
    arabic: "أَسْتَغْفِرُ اللهَ الْعَظِيْمَ الَّذِي لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ وَأَتُوبُ إِلَيْهِ",
    latin: "Astaghfirullaahal 'adziim, alladzii laa ilaaha illaa huwal hayyul qayyuumu wa atuubu ilaih.",
    translation: "Aku memohon ampun kepada Allah Yang Maha Agung, yang tiada Tuhan selain Dia Yang Maha Hidup lagi Maha Berdiri Sendiri, dan aku bertaubat kepada-Nya.",
    count: 3
  },
  {
    id: "antas-salam-lengkap",
    title: "Doa Keselamatan (Lengkap)",
    arabic: "اللَّهُمَّ أَنْتَ السَّلاَمُ، وَمِنْكَ السَّلاَمُ، وَإِلَيْكَ يَعُوْدُ السَّلاَمُ، فَحَيِّنَا رَبَّنَا بِالسَّلاَمِ، وَأَدْخِلْنَا الْجَنَّةَ دَارَ السَّلاَمِ، تَبَارَكْتَ رَبَّنَا وَتَعَالَيْتَ يَا ذَا الْجَلالِ وَالإِكْرَامِ",
    latin: "Allaahumma antas salaam, wa minkas salaam, wa ilaika ya'uudus salaam, fahayyinaa rabbanaa bis salaam, wa adkhilnal jannata daaras salaam, tabaarakta rabbanaa wa ta'aalaita yaa dzal jalaali wal ikraam.",
    translation: "Ya Allah, Engkau adalah Dzat yang memberi keselamatan, dari-Mu lah keselamatan, dan kepada-Mu lah kembalinya keselamatan. Maka hidupkanlah kami, wahai Tuhan kami, dengan keselamatan. Dan masukkanlah kami ke dalam surga, negeri keselamatan. Maha Berkah Engkau, wahai Tuhan kami, dan Maha Tinggi Engkau, wahai Dzat Yang Maha Agung dan Maha Mulia.",
    count: 1
  },
  {
    id: "tahlil-lengkap-10",
    title: "Kalimat Tauhid (10x)",
    arabic: "لَا إِلَهَ إِلَّا اللهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ يُحْيِي وَيُمِيتُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",
    latin: "Laa ilaaha illallaahu wahdahu laa syariikalah, lahul mulku walahul hamdu yuhyii wayumiitu wahuwa 'alaa kulli syai-in qodiir.",
    translation: "Tiada Tuhan selain Allah, Yang Maha Esa, tidak ada sekutu bagi-Nya. Bagi-Nya segala kerajaan dan bagi-Nya segala puji. Dia yang menghidupkan dan mematikan, dan Dia Maha Kuasa atas segala sesuatu.",
    count: 10
  },
  {
    id: "ajirna-minan-nar",
    title: "Mohon Perlindungan Neraka",
    arabic: "اللَّهُمَّ أَجِرْنَا مِنَ النَّارِ",
    latin: "Allaahumma ajirnaa minan naar.",
    translation: "Ya Allah, lindungilah kami dari api neraka.",
    count: 3
  },
  {
    id: "allahumma-ainni",
    title: "Mohon Pertolongan Beribadah",
    arabic: "اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ",
    latin: "Allahumma a'innii 'ala dzikrika wa syukrika wa husni 'ibaadatik.",
    translation: "Ya Allah, bantulah aku untuk selalu mengingat-Mu, bersyukur kepada-Mu, dan beribadah dengan baik kepada-Mu.",
    count: 1
  },
  {
    id: "tasbih",
    title: "Tasbih",
    arabic: "سُبْحَانَ اللهِ",
    latin: "Subhanallah",
    translation: "Maha Suci Allah",
    count: 33
  },
  {
    id: "tahmid",
    title: "Tahmid",
    arabic: "الْحَمْدُ لِلَّهِ",
    latin: "Alhamdulillah",
    translation: "Segala puji bagi Allah",
    count: 33
  },
  {
    id: "takbir",
    title: "Takbir",
    arabic: "اللهُ أَكْبَرُ",
    latin: "Allahu Akbar",
    translation: "Allah Maha Besar",
    count: 33
  },
  {
    id: "tahlil-penutup",
    title: "Penyempurna Zikir",
    arabic: "لَا إِلَهَ إِلَّا اللهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",
    latin: "Laa ilaaha illallaahu wahdahu laa syariikalah, lahul mulku walahul hamdu wahuwa 'alaa kulli syai-in qodiir.",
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
    id: "al-ikhlas",
    title: "Surah Al-Ikhlas",
    arabic: "قُلْ هُوَ اللَّهُ أَحَدٌ. اللَّهُ الصَّمَدُ. لَمْ يَلِدْ وَلَمْ يُولَدْ. وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ",
    latin: "Qul huwallahu ahad. Allahus samad. Lam yalid wa lam yulad. Wa lam yakul lahu kufuwan ahad.",
    translation: "Katakanlah (Muhammad), “Dialah Allah, Yang Maha Esa. Allah tempat meminta segala sesuatu. (Allah) tidak beranak dan tidak pula diperanakkan. Dan tidak ada sesuatu yang setara dengan-Nya.”",
    count: 1
  },
  {
    id: "al-falaq",
    title: "Surah Al-Falaq",
    arabic: "قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ. مِن شَرِّ مَا خَلَقَ. وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ. وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ. وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ",
    latin: "Qul a'udzu birabbil falaq. Min syarri ma khalaq. Wa min syarri ghasiqin idza waqab. Wa min syarri naffatsati fil 'uqad. Wa min syarri hasidin idza hasad.",
    translation: "Katakanlah, “Aku berlindung kepada Tuhan yang menguasai subuh (fajar), dari kejahatan (makhluk yang) Dia ciptakan, dari kejahatan malam apabila telah gelap gulita, dari kejahatan (perempuan-perempuan) penyihir yang meniup pada buhul-buhul (talinya), dan dari kejahatan orang yang dengki apabila dia dengki.”",
    count: 1
  },
  {
    id: "an-nas",
    title: "Surah An-Nas",
    arabic: "قُلْ أَعُوذُ بِرَبِّ النَّاسِ. مَلِكِ النَّاسِ. إِلَهِ النَّاسِ. مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ. الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ. مِنَ الْجِنَّةِ وَالنَّاسِ",
    latin: "Qul a'udzu birabbin nas. Malikin nas. Ilahin nas. Min syarril waswasil khannas. Alladzi yuwaswisu fi sudurin nas. Minal jinnati wan nas.",
    translation: "Katakanlah, “Aku berlindung kepada Tuhannya manusia, Raja manusia, Sembahan manusia, dari kejahatan (bisikan) setan yang bersembunyi, yang membisikkan (kejahatan) ke dalam dada manusia, dari (golongan) jin dan manusia.”",
    count: 1
  },
  {
    id: "doa-pembuka-lengkap",
    title: "Pembukaan Doa (Lengkap)",
    arabic: "بِسْمِ اللهِ الرَّحْمَنِ الرَّحِيْمِ. اَلْحَمْدُ لِلّٰهِ رَبِّ الْعَالَمِيْنَ، حَمْدًا شَاكِرِيْنَ، حَمْدًا نَاعِمِيْنَ، حَمْدًا يُوَافِي نِعَمَهُ وَيُكَافِئُ مَزِيْدَهُ. يَا رَبَّنَا لَكَ الْحَمْدُ كَمَا يَنْبَغِيْ لِجَلَالِ وَجْهِكَ وَعَظِيْمِ سُلْطَانِكَ.",
    latin: "Bismillaahir rahmaanir rahiim. Alhamdulillaahi robbil 'aalamiin, hamdan syaakiriin, hamdan naa'imiin, hamdan yuwaafii ni'amahuu wa yukaafiu maziidah. Yaa rabbanaa lakal hamdu kamaa yanbaghii lijalaali wajhika wa 'adhiimi sulthaanik.",
    translation: "Dengan nama Allah Yang Maha Pengasih lagi Maha Penyayang. Segala puji bagi Allah Tuhan semesta alam, pujian orang-orang yang bersyukur, pujian orang-orang yang memperoleh nikmat, pujian yang sebanding dengan nikmat-nikmat-Nya dan menjamin tambahannya. Wahai Tuhan kami, bagi-Mu-lah segala puji, sebagaimana layak bagi keluhuran wajah-Mu dan keagungan kekuasaan-Mu.",
    count: 1
  },
  {
    id: "sholawat-nabi",
    title: "Sholawat Nabi",
    arabic: "اَللّٰهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِ سَيِّدِنَا مُحَمَّدٍ",
    latin: "Allaahumma sholli 'alaa sayyidinaa Muhammadin wa 'alaa aali sayyidinaa Muhammad.",
    translation: "Ya Allah, limpahkanlah rahmat kepada junjungan kami Nabi Muhammad dan kepada keluarga Nabi Muhammad.",
    count: 1
  },
  {
    id: "doa-mohon-keselamatan-agama",
    title: "Doa Keselamatan Agama",
    arabic: "اَللَّهُمَّ إِنَّا نَسْأَلُكَ سَلاَمَةً فِي الدِّيْنِ، وَعَافِيَةً فِي الْجَسَدِ، وَزِيَادَةً فِي الْعِلْمِ، وَبَرَكَةً فِي الرِّزْقِ، وَتَوْبَةً قَبْلَ الْمَوْتِ، وَرَحْمَةً عِنْدَ الْمَوْتِ، وَمَغْفِرَةً بَعْدَ الْمَوْتِ. اَللَّهُمَّ هَوِّنْ عَلَيْنَا فِي سَكَرَاتِ الْمَوْتِ، وَالنَّجَاةَ مِنَ النَّارِ، وَالْعَفْوَ عِنْدَ الْحِسَابِ.",
    latin: "Allaahumma innaa nas-aluka salaamatan fid diin, wa 'aafiyatan fil jasad, wa ziyaadatan fil 'ilmi, wa barakatan fir rizqi, wa taubatan qablal maut, wa rahmatan 'indal maut, wa maghfiratan ba'dal maut. Allaahumma hawwin 'alainaa fii sakaraatil maut, wan najaata minan naar, wal 'afwa 'indal hisaab.",
    translation: "Ya Allah kami mohon kepada-Mu keselamatan dalam agama, kesehatan dalam tubuh, tambahan dalam ilmu, keberkahan dalam rezeki, taubat sebelum mati, rahmat saat mati, dan ampunan setelah mati. Ya Allah mudahkanlah kami dalam sakaratul maut, selamatkanlah kami dari api neraka, dan berikanlah ampunan saat hari perhitungan (hisab).",
    count: 1
  },
  {
    id: "doa-orang-tua-lengkap",
    title: "Doa Untuk Orang Tua",
    arabic: "اَللَّهُمَّ اغْفِرْلَنَا ذُنُوْبَنَا وَلِوَالِدِيْنَا وَارْحَمْهُمَا كَمَا رَبَّيَانَا صِغَارًا",
    latin: "Allaahummaghfir lanaa dzunuubanaa waliwaalidayyaa warhamhumaa kamaa rabbayaanaa shaghiiraa.",
    translation: "Ya Allah, ampunilah dosa-dosa kami dan dosa kedua orang tua kami, dan sayangilah mereka sebagaimana mereka telah mendidik kami sewaktu kecil.",
    count: 1
  },
  {
    id: "doa-sapu-jagad-lengkap",
    title: "Doa Sapu Jagad",
    arabic: "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ",
    latin: "Rabbanaa aatinaa fid dunyaa hasanah, wa fil aakhirati hasanah, wa qinaa 'adzaaban naar.",
    translation: "Wahai Tuhan kami, berikanlah kami kebaikan di dunia dan kebaikan di akhirat, dan peliharalah kami dari siksa api neraka.",
    count: 1
  },
  {
    id: "doa-penutup-zikr",
    title: "Penutup Doa",
    arabic: "وَصَلَّى اللهُ عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِهِ وَصَحْبِهِ وَسَلَّمَ، وَالْحَمْدُ لِلّٰهِ رَبِّ الْعَالَمِيْنَ",
    latin: "Wa shallallaahu 'alaa sayyidinaa muhammadin wa 'alaa aalihii wa shahbihii wa sallam, wal hamdu lillaahi rabbil 'aalamiin.",
    translation: "Semoga rahmat dan salam senantiasa tercurah kepada junjungan kami Nabi Muhammad, keluarga, dan para sahabatnya. Dan segala puji bagi Allah Tuhan semesta alam.",
    count: 1
  }
];
