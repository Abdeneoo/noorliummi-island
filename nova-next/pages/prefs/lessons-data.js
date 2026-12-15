// Noorliummi Island: written by nova-next/tools/noorliummi-lessons.py from noorliummi.io's series.
// Each lesson is played from the lecturer's own podcast host, as it is.
const LESSONS = {
 "lecturer": "أحمد عامر",
 "feed": "https://www.spreaker.com/show/6273175/episodes/feed",
 "series": [
  {
   "slug": "seerah",
   "title": "السيرة النبوية",
   "eps": [
    {
     "t": "السيرة النبوية (1) - العالم قبل الإسلام",
     "u": "https://api.spreaker.com/download/episode/61206556/1.mp3",
     "s": 2783
    },
    {
     "t": "السيرة النبوية (2) - مولد النبي وبداية شبابه",
     "u": "https://api.spreaker.com/download/episode/61206629/2.mp3",
     "s": 2764
    },
    {
     "t": "السيرة النبوية (3) جزء 1 - وصف النبي صلي الله عليه وسلم وزواجه من السيدة خديجة",
     "u": "https://api.spreaker.com/download/episode/61210326/3_1.mp3",
     "s": 1665
    },
    {
     "t": "السيرة النبوية (3) جزء 2 - وصف النبي صلي الله عليه وسلم وزواجه من السيدة خديجة",
     "u": "https://api.spreaker.com/download/episode/61210342/3_2.mp3",
     "s": 1474
    },
    {
     "t": "السيرة النبوية (4) - نزول الوحي علي النبي والدعوة السرية بمكة",
     "u": "https://api.spreaker.com/download/episode/61210439/4.mp3",
     "s": 3932
    },
    {
     "t": "السيرة النبوية (5) - بداية الجهر بالدعوة",
     "u": "https://api.spreaker.com/download/episode/61210424/5.mp3",
     "s": 3656
    },
    {
     "t": "السيرة النبوية (6) - بداية فترة استضعاف المسلمين في مكة والهجرة إلي الحبشة",
     "u": "https://api.spreaker.com/download/episode/61210428/6.mp3",
     "s": 3807
    },
    {
     "t": "السيرة النبوية (7) - إسلام عمر بن الخطاب ووفاة أبو طالب عم النبي",
     "u": "https://api.spreaker.com/download/episode/61229959/7.mp3",
     "s": 3110
    },
    {
     "t": "السيرة النبوية (8) - عام الحزن ورحلة النبي صلي الله عليه وسلم إلي الطائف",
     "u": "https://api.spreaker.com/download/episode/61229961/8.mp3",
     "s": 3211
    },
    {
     "t": "السيرة النبوية (9) - رحلة الإسراء والمعراج",
     "u": "https://api.spreaker.com/download/episode/61229962/9.mp3",
     "s": 3262
    },
    {
     "t": "السيرة النبوية (10) - الطواف علي القبائل وبيعة العقبة الأولي",
     "u": "https://api.spreaker.com/download/episode/61229963/10.mp3",
     "s": 3910
    },
    {
     "t": "السيرة النبوية (11) - أحداث الهجرة إلي المدينة",
     "u": "https://api.spreaker.com/download/episode/61229964/11.mp3",
     "s": 3992
    },
    {
     "t": "السيرة النبوية (12) - بداية العهد المدني وتأسيس مدينة للمسلمين",
     "u": "https://api.spreaker.com/download/episode/61229965/12.mp3",
     "s": 3044
    },
    {
     "t": "السيرة النبوية (13) - مجتمع المدينة ومفهوم الجهاد في سبيل الله",
     "u": "https://api.spreaker.com/download/episode/61229966/13.mp3",
     "s": 4025
    },
    {
     "t": "السيرة النبوية (14) - غزوة بدر",
     "u": "https://api.spreaker.com/download/episode/61229967/14.mp3",
     "s": 3934
    },
    {
     "t": "السيرة النبوية (15) - أحداث ما بين بدر وأحد",
     "u": "https://api.spreaker.com/download/episode/61229968/15.mp3",
     "s": 2935
    },
    {
     "t": "السيرة النبوية (16) - غزوة أحد",
     "u": "https://api.spreaker.com/download/episode/61230116/16.mp3",
     "s": 4335
    },
    {
     "t": "السيرة النبوية (17) - حادثة الإفك",
     "u": "https://api.spreaker.com/download/episode/61230117/17.mp3",
     "s": 3855
    },
    {
     "t": "السيرة النبوية (18) - غزوة الخندق",
     "u": "https://api.spreaker.com/download/episode/61230119/18.mp3",
     "s": 3754
    },
    {
     "t": "السيرة النبوية (19) - صلح الحديبية",
     "u": "https://api.spreaker.com/download/episode/61230120/19.mp3",
     "s": 3642
    },
    {
     "t": "السيرة النبوية (20) - غزوة خيبر",
     "u": "https://api.spreaker.com/download/episode/61230121/20.mp3",
     "s": 3296
    },
    {
     "t": "السيرة النبوية (21) - أحداث ما قبل فتح مكة",
     "u": "https://api.spreaker.com/download/episode/61230154/21.mp3",
     "s": 4247
    },
    {
     "t": "السيرة النبوية (22) - فتح مكة",
     "u": "https://api.spreaker.com/download/episode/61230156/22.mp3",
     "s": 4056
    },
    {
     "t": "السيرة النبوية (23) - غزوة حنين وحصار الطائف",
     "u": "https://api.spreaker.com/download/episode/61230158/23.mp3",
     "s": 4278
    },
    {
     "t": "السيرة النبوية (24) - غزوة تبوك",
     "u": "https://api.spreaker.com/download/episode/61230161/24.mp3",
     "s": 3787
    },
    {
     "t": "السيرة النبوية (25) - وفاة النبي محمد ﷺ",
     "u": "https://api.spreaker.com/download/episode/61230167/25.mp3",
     "s": 3642
    }
   ]
  },
  {
   "slug": "sahaba",
   "title": "أصحاب رسول الله ﷺ",
   "eps": [
    {
     "t": "أصحاب رسول الله (1) - بلال بن رباح",
     "u": "https://api.spreaker.com/download/episode/62100741/1.mp3",
     "s": 2714
    },
    {
     "t": "أصحاب رسول الله (2) - أنس بن مالك",
     "u": "https://api.spreaker.com/download/episode/62100774/2.mp3",
     "s": 2038
    },
    {
     "t": "أصحاب رسول الله (3) - زيد بن حارثة",
     "u": "https://api.spreaker.com/download/episode/62116942/3.mp3",
     "s": 1762
    },
    {
     "t": "أصحاب رسول الله (4) - أسامة بن زيد بن حارثة",
     "u": "https://api.spreaker.com/download/episode/62116944/4.mp3",
     "s": 1822
    },
    {
     "t": "أصحاب رسول الله (5) - عبد الله بن مسعود",
     "u": "https://api.spreaker.com/download/episode/62116951/5.mp3",
     "s": 2005
    },
    {
     "t": "أصحاب رسول الله (6) - عبد الله بن عمرو بن حرام",
     "u": "https://api.spreaker.com/download/episode/62116974/6.mp3",
     "s": 1525
    },
    {
     "t": "أصحاب رسول الله (7) - جابر بن عبد الله",
     "u": "https://api.spreaker.com/download/episode/62116989/7.mp3",
     "s": 1963
    },
    {
     "t": "أصحاب رسول الله (8) - عمار بن ياسر",
     "u": "https://api.spreaker.com/download/episode/62116995/8.mp3",
     "s": 1752
    },
    {
     "t": "أصحاب رسول الله (9) - أبو هريرة",
     "u": "https://api.spreaker.com/download/episode/62117007/9.mp3",
     "s": 2410
    },
    {
     "t": "أصحاب رسول الله (10) - طلحة بن عبيد الله",
     "u": "https://api.spreaker.com/download/episode/62117010/10.mp3",
     "s": 2341
    },
    {
     "t": "أصحاب رسول الله (11) - الزبير بن العوام",
     "u": "https://api.spreaker.com/download/episode/62144636/11.mp3",
     "s": 2503
    },
    {
     "t": "أصحاب رسول الله (12) - عبد الله بن أم مكتوم",
     "u": "https://api.spreaker.com/download/episode/62144637/12.mp3",
     "s": 1855
    },
    {
     "t": "أصحاب رسول الله (13) - عمرو بن الجموح",
     "u": "https://api.spreaker.com/download/episode/62144638/13.mp3",
     "s": 2151
    },
    {
     "t": "أصحاب رسول الله (14) - أبو عبيدة بن الجراح",
     "u": "https://api.spreaker.com/download/episode/62144642/14.mp3",
     "s": 2142
    },
    {
     "t": "أصحاب رسول الله (15) - معاذ بن جبل",
     "u": "https://api.spreaker.com/download/episode/62144643/15.mp3",
     "s": 2656
    },
    {
     "t": "أصحاب رسول الله (16) - سعد بن عبادة",
     "u": "https://api.spreaker.com/download/episode/62144645/16.mp3",
     "s": 2196
    },
    {
     "t": "أصحاب رسول الله (17) - حذيفة بن اليمان",
     "u": "https://api.spreaker.com/download/episode/62144646/17.mp3",
     "s": 1749
    },
    {
     "t": "أصحاب رسول الله (18) - وحشي بن حرب وعكرمة بن أبي جهل",
     "u": "https://api.spreaker.com/download/episode/62144648/18.mp3",
     "s": 1985
    },
    {
     "t": "أصحاب رسول الله (19) - سلمان الفارسي",
     "u": "https://api.spreaker.com/download/episode/62144649/19.mp3",
     "s": 2270
    },
    {
     "t": "أصحاب رسول الله (20) - أبو طلحة الأنصاري",
     "u": "https://api.spreaker.com/download/episode/62144650/20.mp3",
     "s": 2448
    },
    {
     "t": "أصحاب رسول الله (21) - عبد الله بن عباس",
     "u": "https://api.spreaker.com/download/episode/62144651/21.mp3",
     "s": 3093
    }
   ]
  },
  {
   "slug": "quran-stories",
   "title": "قصص القرآن",
   "eps": [
    {
     "t": "قصص القرآن (1) - بلعام بن باعوراء وكيفية الثبات بعد رمضان",
     "u": "https://api.spreaker.com/download/episode/64189974/1.mp3",
     "s": 3896
    },
    {
     "t": "قصص القرآن (2) - أصحاب السبت",
     "u": "https://api.spreaker.com/download/episode/64190287/2.mp3",
     "s": 2977
    },
    {
     "t": "قصص القرآن (3) - بقرة بني إسرائيل",
     "u": "https://api.spreaker.com/download/episode/64191241/3.mp3",
     "s": 3009
    },
    {
     "t": "قصص القرآن (4) - طالوت وجالوت الجزء الأول",
     "u": "https://api.spreaker.com/download/episode/64191242/4.mp3",
     "s": 3526
    },
    {
     "t": "قصص القرآن (5) - طالوت وجالوت الجزء الثاني",
     "u": "https://api.spreaker.com/download/episode/64191245/5.mp3",
     "s": 3223
    },
    {
     "t": "قصص القرآن (6) - قارون والتعامل مع فتنة المال",
     "u": "https://api.spreaker.com/download/episode/64191247/6.mp3",
     "s": 3533
    },
    {
     "t": "قصص القرآن (7) - أصحاب الكهف",
     "u": "https://api.spreaker.com/download/episode/64191252/7.mp3",
     "s": 3797
    },
    {
     "t": "قصص القرآن (8) - صاحب الجنتين",
     "u": "https://api.spreaker.com/download/episode/64191253/8.mp3",
     "s": 1823
    },
    {
     "t": "قصص القرآن (9) - سيدنا موسى والخضر",
     "u": "https://api.spreaker.com/download/episode/64191255/9.mp3",
     "s": 3743
    },
    {
     "t": "قصص القرآن (10) - ذو القرنين",
     "u": "https://api.spreaker.com/download/episode/64191257/10.mp3",
     "s": 2769
    }
   ]
  },
  {
   "slug": "majalis-27-29",
   "title": "مجالس القرآن: تدبر الأجزاء ٢٧–٢٩",
   "eps": [
    {
     "t": "مجالس القرآن (1) - سورة ق",
     "u": "https://api.spreaker.com/download/episode/62144652/1.mp3",
     "s": 4023
    },
    {
     "t": "مجالس القرآن (2) - سورة الطور",
     "u": "https://api.spreaker.com/download/episode/62144654/2.mp3",
     "s": 4416
    },
    {
     "t": "مجالس القرآن (3) - سورة الذاريات",
     "u": "https://api.spreaker.com/download/episode/62144655/3.mp3",
     "s": 4223
    },
    {
     "t": "مجالس القرآن (4) - سورة النجم",
     "u": "https://api.spreaker.com/download/episode/62144656/4.mp3",
     "s": 3435
    },
    {
     "t": "مجالس القرآن (5) - سورة القمر",
     "u": "https://api.spreaker.com/download/episode/62144657/5.mp3",
     "s": 3827
    },
    {
     "t": "مجالس القرآن (6) - سورة الرحمن",
     "u": "https://api.spreaker.com/download/episode/62144658/6.mp3",
     "s": 3805
    },
    {
     "t": "مجالس القرآن (7) - سورة الواقعة",
     "u": "https://api.spreaker.com/download/episode/62144659/7.mp3",
     "s": 3141
    },
    {
     "t": "مجالس القرآن (8) - سورة الواقعة الجزء الثاني",
     "u": "https://api.spreaker.com/download/episode/62144660/8.mp3",
     "s": 3226
    },
    {
     "t": "مجالس القرآن (9) - سورة الحديد",
     "u": "https://api.spreaker.com/download/episode/62144661/9.mp3",
     "s": 4332
    },
    {
     "t": "مجالس القرآن (10) - سورة الحديد الجزء الثاني",
     "u": "https://api.spreaker.com/download/episode/62144662/10.mp3",
     "s": 3730
    },
    {
     "t": "مجالس القرآن (11) - سورة التغابن",
     "u": "https://api.spreaker.com/download/episode/62144663/11.mp3",
     "s": 3287
    },
    {
     "t": "مجالس القرآن (12) - سورة الملك",
     "u": "https://api.spreaker.com/download/episode/62144666/12.mp3",
     "s": 3466
    },
    {
     "t": "مجالس القرآن (13) - سورة القلم",
     "u": "https://api.spreaker.com/download/episode/62144670/13.mp3",
     "s": 3948
    },
    {
     "t": "مجالس القرآن (14) - سورة الحاقة",
     "u": "https://api.spreaker.com/download/episode/62144672/14.mp3",
     "s": 4166
    },
    {
     "t": "مجالس القرآن (15) - سورة المعارج",
     "u": "https://api.spreaker.com/download/episode/62144673/15.mp3",
     "s": 4077
    },
    {
     "t": "مجالس القرآن (16) - سورة المزمل",
     "u": "https://api.spreaker.com/download/episode/62144674/16.mp3",
     "s": 4056
    },
    {
     "t": "مجالس القرآن (17) - سورة المدثر",
     "u": "https://api.spreaker.com/download/episode/62144675/17.mp3",
     "s": 4652
    },
    {
     "t": "مجالس القرآن (18) - سورة القيامة",
     "u": "https://api.spreaker.com/download/episode/62144678/18.mp3",
     "s": 4010
    },
    {
     "t": "مجالس القرآن (19) - سورة الإنسان",
     "u": "https://api.spreaker.com/download/episode/62144680/19.mp3",
     "s": 3823
    },
    {
     "t": "مجالس القرآن (20) - سورة المرسلات",
     "u": "https://api.spreaker.com/download/episode/62144681/20.mp3",
     "s": 4720
    },
    {
     "t": "مجالس القرآن (21) - سورة نوح",
     "u": "https://api.spreaker.com/download/episode/62144682/21.mp3",
     "s": 4332
    },
    {
     "t": "مجالس القرآن (22) - سورة الجن",
     "u": "https://api.spreaker.com/download/episode/62624026/22.mp3",
     "s": 3394
    }
   ]
  },
  {
   "slug": "majalis-fatir",
   "title": "مجالس القرآن: تدبر سورة فاطر",
   "eps": [
    {
     "t": "مجالس القرآن (23) - سورة فاطر الجزء الاول",
     "u": "https://api.spreaker.com/download/episode/70516609/ahmed_amer_youtube.mp3",
     "s": 3462
    },
    {
     "t": "مجالس القرآن (24) - سورة فاطر الجزء الثاني",
     "u": "https://api.spreaker.com/download/episode/70516655/ahmed_amer_youtube.mp3",
     "s": 3170
    },
    {
     "t": "مجالس القرآن (25) - سورة فاطر الجزء الثالث",
     "u": "https://api.spreaker.com/download/episode/70516694/ahmed_amer_youtube.mp3",
     "s": 2598
    },
    {
     "t": "مجالس القرآن (26) - سورة فاطر الجزء الرابع",
     "u": "https://api.spreaker.com/download/episode/70516732/ahmed_amer_youtube.mp3",
     "s": 2371
    },
    {
     "t": "مجالس القرآن (27) - سورة فاطر الجزء الخامس",
     "u": "https://api.spreaker.com/download/episode/70516751/ahmed_amer_youtube.mp3",
     "s": 2425
    }
   ]
  },
  {
   "slug": "istiraha",
   "title": "استراحة نفسية (بودكاست استراحة)",
   "eps": [
    {
     "t": "إستراحة نفسية (1) - تزكية النفس (العبودية لله وحده)",
     "u": "https://api.spreaker.com/download/episode/67461230/1.mp3",
     "s": 9679
    },
    {
     "t": "إستراحة نفسية (2) - تزكية النفس (الدنيا الفانية)",
     "u": "https://api.spreaker.com/download/episode/67497027/2.mp3",
     "s": 6636
    },
    {
     "t": "إستراحة نفسية (3) - تزكية النفس (فهم النفس)",
     "u": "https://api.spreaker.com/download/episode/67497099/3.mp3",
     "s": 7042
    },
    {
     "t": "إستراحة نفسية (4) - تزكية النفس (قلب المؤمن)",
     "u": "https://api.spreaker.com/download/episode/67497141/4.mp3",
     "s": 7899
    },
    {
     "t": "إستراحة نفسية (5) - إلى القرآن (قصة القرآن)",
     "u": "https://api.spreaker.com/download/episode/67497223/5.mp3",
     "s": 6505
    },
    {
     "t": "إستراحة نفسية (6) - إلى القرآن (الإيمان بالقرآن)",
     "u": "https://api.spreaker.com/download/episode/67497229/6.mp3",
     "s": 6433
    },
    {
     "t": "إستراحة نفسية (7) - إلى القرآن (ليه مش حاسس بالقرآن؟)",
     "u": "https://api.spreaker.com/download/episode/67497243/7.mp3",
     "s": 7242
    },
    {
     "t": "إستراحة نفسية (8) - إلى القرآن (الحل)",
     "u": "https://api.spreaker.com/download/episode/67497246/8.mp3",
     "s": 7042
    },
    {
     "t": "إستراحة نفسية (14) - مسايسة النفس في رمضان",
     "u": "https://api.spreaker.com/download/episode/70540415/ahmed_amer_youtube.mp3",
     "s": 5562
    },
    {
     "t": "إستراحة نفسية (15) - دلني على رمضان",
     "u": "https://api.spreaker.com/download/episode/70540419/ahmed_amer_youtube.mp3",
     "s": 6391
    }
   ]
  }
 ]
};
