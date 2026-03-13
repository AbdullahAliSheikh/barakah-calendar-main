// export const hijriMonths: HijriMonth[] = [
//   {
//     id: 1,
//     name: "Muharram",
//     arabic: "مُحَرَّم",
//     days: 30,
//     holyDays: [
//       {
//         day: 1,
//         title: "Islamic New Year",
//         titleUrdu: "اسلامی نیا سال",
//         description: "Beginning of the new Hijri year",
//         type: "celebration",
//         references: [
//           { source: "quran", text: "Indeed, the number of months with Allah is twelve [lunar] months in the register of Allah [from] the day He created the heavens and the earth; of these, four are sacred.", citation: "Surah At-Tawbah 9:36" },
//         ],
//       },
//       {
//         day: 9,
//         title: "Tasu'a",
//         titleUrdu: "تاسوعا",
//         description: "Day before Ashura – recommended fasting",
//         type: "fasting",
//         references: [
//           { source: "hadith", text: "If I live until next year, I will fast on the ninth day (of Muharram).", citation: "Sahih Muslim 1134" },
//         ],
//       },
//       {
//         day: 10,
//         title: "Ashura",
//         titleUrdu: "عاشوراء",
//         description: "Day of Ashura – significant day of fasting and remembrance",
//         type: "mourning",
//         references: [
//           { source: "hadith", text: "The Prophet ﷺ came to Madinah and saw the Jews fasting on the day of Ashura. He said, 'What is this?' They said, 'This is a good day; this is the day when Allah saved the Children of Israel from their enemy, and Musa fasted on this day.' He ﷺ said, 'We have more right to Musa than you,' so he fasted on this day and told the people to fast.", citation: "Sahih al-Bukhari 2004" },
//           { source: "hadith", text: "Fasting the day of Ashura, I hope that Allah will accept it as expiation for the previous year.", citation: "Sahih Muslim 1162" },
//         ],
//       },
//     ],
//     monthReferences: [
//       { source: "hadith", text: "The best of fasting after Ramadan is fasting in the month of Allah, Muharram.", citation: "Sahih Muslim 1163" },
//     ],
//   },
//   {
//     id: 2,
//     name: "Safar",
//     arabic: "صَفَر",
//     days: 29,
//     holyDays: [],
//     monthReferences: [
//       { source: "hadith", text: "There is no (bad omen in the month of) Safar.", citation: "Sahih al-Bukhari 5757" },
//       { source: "hadith", text: "No disease is conveyed (by itself) without the permission of Allah... and there is no (superstition regarding) Safar.", citation: "Sahih Muslim 2220" },
//     ],
//   },
//   {
//     id: 3,
//     name: "Rabi al-Awwal",
//     arabic: "رَبِيع الأَوَّل",
//     days: 30,
//     holyDays: [],
//     monthReferences: [],
//   },
//   {
//     id: 4,
//     name: "Rabi al-Thani",
//     arabic: "رَبِيع الثَّانِي",
//     days: 29,
//     holyDays: [],
//     monthReferences: [],
//   },
//   {
//     id: 5,
//     name: "Jumada al-Ula",
//     arabic: "جُمَادَى الأُولَى",
//     days: 30,
//     holyDays: [],
//     monthReferences: [],
//   },
//   {
//     id: 6,
//     name: "Jumada al-Thani",
//     arabic: "جُمَادَى الثَّانِيَة",
//     days: 29,
//     holyDays: [],
//     monthReferences: [],
//   },
//   {
//     id: 7,
//     name: "Rajab",
//     arabic: "رَجَب",
//     days: 30,
//     holyDays: [],
//     monthReferences: [
//       { source: "quran", text: "Indeed, the number of months with Allah is twelve... of these, four are sacred.", citation: "Surah At-Tawbah 9:36" },
//       { source: "hadith", text: "O Allah, bless us in Rajab and Sha'ban, and let us reach Ramadan.", citation: "Musnad Ahmad 2346 (weak chain but widely cited)" },
//     ],
//   },
//   {
//     id: 8,
//     name: "Sha'ban",
//     arabic: "شَعْبَان",
//     days: 29,
//     holyDays: [],
//     monthReferences: [
//       { source: "hadith", text: "The Prophet ﷺ used to fast most of Sha'ban. He said: 'It is a month that people neglect between Rajab and Ramadan. It is a month in which deeds are raised to the Lord of the worlds, and I like my deeds to be raised while I am fasting.'", citation: "Sunan an-Nasa'i 2357" },
//     ],
//   },
//   {
//     id: 9,
//     name: "Ramadan",
//     arabic: "رَمَضَان",
//     days: 30,
//     holyDays: [
//       {
//         day: 1,
//         title: "Start of Ramadan",
//         titleUrdu: "رمضان کا آغاز",
//         description: "Beginning of the holy month of fasting",
//         type: "fasting",
//         references: [
//           { source: "quran", text: "The month of Ramadan [is that] in which was revealed the Quran, a guidance for the people and clear proofs of guidance and criterion. So whoever sights [the new moon of] the month, let him fast it.", citation: "Surah Al-Baqarah 2:185" },
//           { source: "hadith", text: "When the month of Ramadan starts, the gates of heaven are opened and the gates of Hell are closed and the devils are chained.", citation: "Sahih al-Bukhari 1899" },
//         ],
//       },
//       {
//         day: 17,
//         title: "Battle of Badr",
//         titleUrdu: "غزوہ بدر",
//         description: "Anniversary of the first major battle in Islam",
//         type: "major",
//         references: [
//           { source: "quran", text: "And already had Allah given you victory at [the battle of] Badr while you were few in number. Then fear Allah; perhaps you will be grateful.", citation: "Surah Aal-e-Imran 3:123" },
//         ],
//       },
//       // 20–29 Possible Laylat-ul-Qadr
//       ...Array.from({ length: 10 }, (_, i) => {
//         const day = 20 + i;
//         return {
//           day,
//           title: day === 27 ? "Laylat al-Qadr" : "Possible Laylat-ul-Qadr",
//           titleUrdu: day === 27 ? "شبِ قدر" : "ممکنہ شبِ قدر",
//           description: day === 27 ? "The Night of Power – better than a thousand months" : "One of the odd nights – seek Laylat al-Qadr",
//           type: "major",
//           references: day === 27
//             ? [
//                 { source: "quran", text: "Indeed, We sent it [the Quran] down during the Night of Power. And what can make you know what the Night of Power is? The Night of Power is better than a thousand months.", citation: "Surah Al-Qadr 97:1-3" },
//                 { source: "hadith", text: "Whoever stands (in prayer) during Laylat al-Qadr out of faith and hoping for reward, his previous sins will be forgiven.", citation: "Sahih al-Bukhari 1901" },
//               ]
//             : [
//                 { source: "hadith", text: "Search for Laylat al-Qadr in the odd nights of the last ten days of Ramadan.", citation: "Sahih al-Bukhari 2017" },
//               ],
//         };
//       }),
//     ],
//     monthReferences: [
//       { source: "quran", text: "The month of Ramadan [is that] in which was revealed the Quran, a guidance for the people and clear proofs of guidance and criterion.", citation: "Surah Al-Baqarah 2:185" },
//       { source: "hadith", text: "Whoever fasts during Ramadan out of sincere faith and hoping to attain Allah's rewards, then all his past sins will be forgiven.", citation: "Sahih al-Bukhari 38" },
//     ],
//   },
//   {
//     id: 10,
//     name: "Shawwal",
//     arabic: "شَوَّال",
//     days: 29,
//     holyDays: [
//       {
//         day: 1,
//         title: "Eid al-Fitr",
//         titleUrdu: "عید الفطر",
//         description: "Festival of Breaking the Fast",
//         type: "celebration",
//         references: [
//           { source: "hadith", text: "The Prophet ﷺ forbade fasting on the day of Eid al-Fitr and Eid al-Adha.", citation: "Sahih al-Bukhari 1991" },
//         ],
//       },
//       {
//         day: 2,
//         title: "Eid al-Fitr (Day 2)",
//         titleUrdu: "عید الفطر (دوسرا دن)",
//         description: "Continuation of Eid celebrations",
//         type: "celebration",
//         references: [],
//       },
//       {
//         day: 3,
//         title: "Eid al-Fitr (Day 3)",
//         titleUrdu: "عید الفطر (تیسرا دن)",
//         description: "Continuation of Eid celebrations",
//         type: "celebration",
//         references: [],
//       },
//     ],
//     monthReferences: [
//       { source: "hadith", text: "Whoever fasts Ramadan then follows it with six days of Shawwal, it is as if he fasted the entire year.", citation: "Sahih Muslim 1164" },
//     ],
//   },
//   {
//     id: 11,
//     name: "Dhul Qi'dah",
//     arabic: "ذُو القَعْدَة",
//     days: 30,
//     holyDays: [],
//     monthReferences: [
//       { source: "quran", text: "Indeed, the number of months with Allah is twelve [lunar] months... of these, four are sacred. That is the correct religion, so do not wrong yourselves during them.", citation: "Surah At-Tawbah 9:36" },
//       { source: "hadith", text: "The division of time has turned to its original form which was current when Allah created the heavens and the earth. The year is of twelve months, out of which four months are sacred: Three are in succession – Dhul Qi'dah, Dhul Hijjah and Muharram, and (the fourth is) Rajab.", citation: "Sahih al-Bukhari 3197" },
//     ],
//   },
//   {
//     id: 12,
//     name: "Dhul Hijjah",
//     arabic: "ذُو الحِجَّة",
//     days: 29,
//     holyDays: [
//       {
//         day: 8,
//         title: "Day of Tarwiyah",
//         titleUrdu: "یوم الترویہ",
//         description: "Pilgrims head to Mina – start of Hajj rituals",
//         type: "major",
//         references: [
//           { source: "quran", text: "And [mention] when We designated for Abraham the site of the House, [saying], 'Do not associate anything with Me and purify My House for those who perform Tawaf and those who stand [in prayer] and those who bow and prostrate.'", citation: "Surah Al-Hajj 22:26" },
//         ],
//       },
//       {
//         day: 9,
//         title: "Day of Arafah",
//         titleUrdu: "یوم عرفہ",
//         description: "Standing at Arafah – most important day of Hajj; fasting recommended for non-pilgrims",
//         type: "fasting",
//         references: [
//           { source: "hadith", text: "Fasting on the Day of Arafah expiates the sins of two years: the past one and the coming one.", citation: "Sahih Muslim 1162" },
//           { source: "quran", text: "This day I have perfected for you your religion and completed My favor upon you and have approved for you Islam as religion.", citation: "Surah Al-Ma'idah 5:3" },
//         ],
//       },
//       {
//         day: 10,
//         title: "Eid al-Adha",
//         titleUrdu: "عید الاضحیٰ",
//         description: "Festival of Sacrifice",
//         type: "celebration",
//         references: [
//           { source: "quran", text: "So pray to your Lord and sacrifice [to Him alone].", citation: "Surah Al-Kawthar 108:2" },
//           { source: "hadith", text: "The greatest day in the sight of Allah is the Day of Sacrifice.", citation: "Sunan Abu Dawud 1765" },
//         ],
//       },
//       {
//         day: 11,
//         title: "Days of Tashreeq",
//         titleUrdu: "ایام تشریق",
//         description: "Days of eating, drinking, and remembrance of Allah",
//         type: "celebration",
//         references: [
//           { source: "quran", text: "And remember Allah during [specific] numbered days.", citation: "Surah Al-Baqarah 2:203" },
//           { source: "hadith", text: "The days of Tashreeq are days of eating, drinking, and remembering Allah.", citation: "Sahih Muslim 1141" },
//         ],
//       },
//       {
//         day: 12,
//         title: "Days of Tashreeq",
//         titleUrdu: "ایام تشریق",
//         description: "Days of eating, drinking, and remembrance of Allah",
//         type: "celebration",
//         references: [],
//       },
//       {
//         day: 13,
//         title: "Days of Tashreeq",
//         titleUrdu: "ایام تشریق",
//         description: "Last day of Tashreeq",
//         type: "celebration",
//         references: [],
//       },
//     ],
//     monthReferences: [
//       { source: "hadith", text: "There are no days in which righteous deeds are more beloved to Allah than these ten days (of Dhul Hijjah).", citation: "Sahih al-Bukhari 969" },
//       { source: "quran", text: "By the dawn, and by the ten nights.", citation: "Surah Al-Fajr 89:1-2" },
//     ],
//   },
// ];

export const hijriMonths: HijriMonth[] = [
  {
    id: 1,
    name: "Muharram",
    arabic: "مُحَرَّم",
    days: 30,
    holyDays: [
      {
        day: 1,
        title: "Islamic New Year",
        titleUrdu: "اسلامی نیا سال",
        description: "Beginning of the new Hijri year",
        type: "celebration",
        references: [
          { source: "quran", text: "Indeed, the number of months with Allah is twelve [lunar] months in the register of Allah [from] the day He created the heavens and the earth; of these, four are sacred.", citation: "Surah At-Tawbah 9:36" },
        ],
      },
      {
        day: 9,
        title: "Tasu'a",
        titleUrdu: "تاسوعا",
        description: "Day before Ashura – recommended fasting",
        type: "fasting",
        references: [
          { source: "hadith", text: "If I live until next year, I will fast on the ninth day (of Muharram).", citation: "Sahih Muslim 1134" },
        ],
      },
      {
        day: 10,
        title: "Ashura",
        titleUrdu: "عاشوراء",
        description: "Day of Ashura – significant day of fasting and remembrance",
        type: "mourning",
        references: [
          { source: "hadith", text: "The Prophet ﷺ came to Madinah and saw the Jews fasting on the day of Ashura. He said, 'What is this?' They said, 'This is a good day; this is the day when Allah saved the Children of Israel from their enemy, and Musa fasted on this day.' He ﷺ said, 'We have more right to Musa than you,' so he fasted on this day and told the people to fast.", citation: "Sahih al-Bukhari 2004" },
          { source: "hadith", text: "Fasting the day of Ashura, I hope that Allah will accept it as expiation for the previous year.", citation: "Sahih Muslim 1162" },
        ],
      },
    ],
    monthReferences: [
      { source: "hadith", text: "The best of fasting after Ramadan is fasting in the month of Allah, Muharram.", citation: "Sahih Muslim 1163" },
    ],
  },
  {
    id: 2,
    name: "Safar",
    arabic: "صَفَر",
    days: 29,
    holyDays: [],
    monthReferences: [
      { source: "hadith", text: "There is no (bad omen in the month of) Safar.", citation: "Sahih al-Bukhari 5757" },
      { source: "hadith", text: "No disease is conveyed (by itself) without the permission of Allah... and there is no (superstition regarding) Safar.", citation: "Sahih Muslim 2220" },
    ],
  },
  {
    id: 3,
    name: "Rabi al-Awwal",
    arabic: "رَبِيع الأَوَّل",
    days: 30,
    holyDays: [],
    monthReferences: [],
  },
  {
    id: 4,
    name: "Rabi al-Thani",
    arabic: "رَبِيع الثَّانِي",
    days: 29,
    holyDays: [],
    monthReferences: [],
  },
  {
    id: 5,
    name: "Jumada al-Ula",
    arabic: "جُمَادَى الأُولَى",
    days: 30,
    holyDays: [],
    monthReferences: [],
  },
  {
    id: 6,
    name: "Jumada al-Thani",
    arabic: "جُمَادَى الثَّانِيَة",
    days: 29,
    holyDays: [],
    monthReferences: [],
  },
  {
    id: 7,
    name: "Rajab",
    arabic: "رَجَب",
    days: 30,
    holyDays: [],
    monthReferences: [
      { source: "quran", text: "Indeed, the number of months with Allah is twelve... of these, four are sacred.", citation: "Surah At-Tawbah 9:36" },
      { source: "hadith", text: "O Allah, bless us in Rajab and Sha'ban, and let us reach Ramadan.", citation: "Musnad Ahmad 2346 (weak chain but widely cited)" },
    ],
  },
  {
    id: 8,
    name: "Sha'ban",
    arabic: "شَعْبَان",
    days: 29,
    holyDays: [],
    monthReferences: [
      { source: "hadith", text: "The Prophet ﷺ used to fast most of Sha'ban. He said: 'It is a month that people neglect between Rajab and Ramadan. It is a month in which deeds are raised to the Lord of the worlds, and I like my deeds to be raised while I am fasting.'", citation: "Sunan an-Nasa'i 2357" },
    ],
  },
  {
    id: 9,
    name: "Ramadan",
    arabic: "رَمَضَان",
    days: 30,
    holyDays: [
      {
        day: 1,
        title: "Start of Ramadan",
        titleUrdu: "رمضان کا آغاز",
        description: "Beginning of the holy month of fasting",
        type: "fasting",
        references: [
          { source: "quran", text: "The month of Ramadan [is that] in which was revealed the Quran, a guidance for the people and clear proofs of guidance and criterion. So whoever sights [the new moon of] the month, let him fast it.", citation: "Surah Al-Baqarah 2:185" },
          { source: "hadith", text: "When the month of Ramadan starts, the gates of heaven are opened and the gates of Hell are closed and the devils are chained.", citation: "Sahih al-Bukhari 1899" },
        ],
      },
      {
        day: 17,
        title: "Battle of Badr",
        titleUrdu: "غزوہ بدر",
        description: "Anniversary of the first major battle in Islam",
        type: "major",
        references: [
          { source: "quran", text: "And already had Allah given you victory at [the battle of] Badr while you were few in number. Then fear Allah; perhaps you will be grateful.", citation: "Surah Aal-e-Imran 3:123" },
        ],
      },
      // 20–29 Possible Laylat-ul-Qadr (including 27th)
      ...Array.from({ length: 10 }, (_, i) => {
        const day = 20 + i;
        return {
          day,
          title: "Possible Laylat-ul-Qadr",
          titleUrdu: "ممکنہ شبِ قدر",
          description: "One of the odd nights – seek Laylat al-Qadr",
          type: "major",
          references: [
            { source: "hadith", text: "Search for Laylat al-Qadr in the odd nights of the last ten days of Ramadan.", citation: "Sahih al-Bukhari 2017" },
          ],
        };
      }),
    ],
    monthReferences: [
      { source: "quran", text: "The month of Ramadan [is that] in which was revealed the Quran, a guidance for the people and clear proofs of guidance and criterion.", citation: "Surah Al-Baqarah 2:185" },
      { source: "hadith", text: "Whoever fasts during Ramadan out of sincere faith and hoping to attain Allah's rewards, then all his past sins will be forgiven.", citation: "Sahih al-Bukhari 38" },
    ],
  },
  {
    id: 10,
    name: "Shawwal",
    arabic: "شَوَّال",
    days: 29,
    holyDays: [
      {
        day: 1,
        title: "Eid al-Fitr",
        titleUrdu: "عید الفطر",
        description: "Festival of Breaking the Fast",
        type: "celebration",
        references: [
          { source: "hadith", text: "The Prophet ﷺ forbade fasting on the day of Eid al-Fitr and Eid al-Adha.", citation: "Sahih al-Bukhari 1991" },
        ],
      },
      {
        day: 2,
        title: "Eid al-Fitr (Day 2)",
        titleUrdu: "عید الفطر (دوسرا دن)",
        description: "Continuation of Eid celebrations",
        type: "celebration",
        references: [],
      },
      {
        day: 3,
        title: "Eid al-Fitr (Day 3)",
        titleUrdu: "عید الفطر (تیسرا دن)",
        description: "Continuation of Eid celebrations",
        type: "celebration",
        references: [],
      },
    ],
    monthReferences: [
      { source: "hadith", text: "Whoever fasts Ramadan then follows it with six days of Shawwal, it is as if he fasted the entire year.", citation: "Sahih Muslim 1164" },
    ],
  },
  {
    id: 11,
    name: "Dhul Qi'dah",
    arabic: "ذُو القَعْدَة",
    days: 30,
    holyDays: [],
    monthReferences: [
      { source: "quran", text: "Indeed, the number of months with Allah is twelve [lunar] months... of these, four are sacred. That is the correct religion, so do not wrong yourselves during them.", citation: "Surah At-Tawbah 9:36" },
      { source: "hadith", text: "The division of time has turned to its original form which was current when Allah created the heavens and the earth. The year is of twelve months, out of which four months are sacred: Three are in succession – Dhul Qi'dah, Dhul Hijjah and Muharram, and (the fourth is) Rajab.", citation: "Sahih al-Bukhari 3197" },
    ],
  },
  {
    id: 12,
    name: "Dhul Hijjah",
    arabic: "ذُو الحِجَّة",
    days: 29,
    holyDays: [
      {
        day: 8,
        title: "Day of Tarwiyah",
        titleUrdu: "یوم الترویہ",
        description: "Pilgrims head to Mina – start of Hajj rituals",
        type: "major",
        references: [
          { source: "quran", text: "And [mention] when We designated for Abraham the site of the House, [saying], 'Do not associate anything with Me and purify My House for those who perform Tawaf and those who stand [in prayer] and those who bow and prostrate.'", citation: "Surah Al-Hajj 22:26" },
        ],
      },
      {
        day: 9,
        title: "Day of Arafah",
        titleUrdu: "یوم عرفہ",
        description: "Standing at Arafah – most important day of Hajj; fasting recommended for non-pilgrims",
        type: "fasting",
        references: [
          { source: "hadith", text: "Fasting on the Day of Arafah expiates the sins of two years: the past one and the coming one.", citation: "Sahih Muslim 1162" },
          { source: "quran", text: "This day I have perfected for you your religion and completed My favor upon you and have approved for you Islam as religion.", citation: "Surah Al-Ma'idah 5:3" },
        ],
      },
      {
        day: 10,
        title: "Eid al-Adha",
        titleUrdu: "عید الاضحیٰ",
        description: "Festival of Sacrifice",
        type: "celebration",
        references: [
          { source: "quran", text: "So pray to your Lord and sacrifice [to Him alone].", citation: "Surah Al-Kawthar 108:2" },
          { source: "hadith", text: "The greatest day in the sight of Allah is the Day of Sacrifice.", citation: "Sunan Abu Dawud 1765" },
        ],
      },
      {
        day: 11,
        title: "Days of Tashreeq",
        titleUrdu: "ایام تشریق",
        description: "Days of eating, drinking, and remembrance of Allah",
        type: "celebration",
        references: [
          { source: "quran", text: "And remember Allah during [specific] numbered days.", citation: "Surah Al-Baqarah 2:203" },
          { source: "hadith", text: "The days of Tashreeq are days of eating, drinking, and remembering Allah.", citation: "Sahih Muslim 1141" },
        ],
      },
      {
        day: 12,
        title: "Days of Tashreeq",
        titleUrdu: "ایام تشریق",
        description: "Days of eating, drinking, and remembrance of Allah",
        type: "celebration",
        references: [],
      },
      {
        day: 13,
        title: "Days of Tashreeq",
        titleUrdu: "ایام تشریق",
        description: "Last day of Tashreeq",
        type: "celebration",
        references: [],
      },
    ],
    monthReferences: [
      { source: "hadith", text: "There are no days in which righteous deeds are more beloved to Allah than these ten days (of Dhul Hijjah).", citation: "Sahih al-Bukhari 969" },
      { source: "quran", text: "By the dawn, and by the ten nights.", citation: "Surah Al-Fajr 89:1-2" },
    ],
  },
];