// ===== DỮ LIỆU TỪ VỰNG =====
const rawVocabData = [
  // ── DAY 1 ── Tính từ sở hữu
  { id: 1,  en: "my",              ipa: "/maɪ/",            vi: "của tôi",                              day: 1, category: "pos",  catName: "Tính từ sở hữu" },
  { id: 2,  en: "your",            ipa: "/jɔːr/",           vi: "của bạn / các bạn",                   day: 1, category: "pos",  catName: "Tính từ sở hữu" },
  { id: 3,  en: "his",             ipa: "/hɪz/",            vi: "của anh ấy",                           day: 1, category: "pos",  catName: "Tính từ sở hữu" },
  { id: 4,  en: "her",             ipa: "/hɜːr/",           vi: "của cô ấy",                            day: 1, category: "pos",  catName: "Tính từ sở hữu" },
  { id: 5,  en: "its",             ipa: "/ɪts/",            vi: "của nó",                               day: 1, category: "pos",  catName: "Tính từ sở hữu" },
  { id: 6,  en: "our",             ipa: "/ˈaʊ.ər/",         vi: "của chúng tôi",                        day: 1, category: "pos",  catName: "Tính từ sở hữu" },
  { id: 7,  en: "their",           ipa: "/ðeər/",           vi: "của họ",                               day: 1, category: "pos",  catName: "Tính từ sở hữu" },
  // ── DAY 1 ── Từ vựng Unit
  { id: 8,  en: "minority",        ipa: "/maɪˈnɒr.ə.ti/",  vi: "thiểu số / dân tộc thiểu số",         day: 1, category: "unit", catName: "Từ vựng Unit" },
  { id: 9,  en: "livestock",       ipa: "/ˈlaɪv.stɒk/",    vi: "gia súc, vật nuôi",                   day: 1, category: "unit", catName: "Từ vựng Unit" },
  { id: 10, en: "harvest",         ipa: "/ˈhɑː.vɪst/",     vi: "vụ mùa, vụ thu hoạch",                day: 1, category: "unit", catName: "Từ vựng Unit" },
  { id: 11, en: "feature",         ipa: "/ˈfiː.tʃər/",     vi: "nét đặc trưng, điểm nổi bật",         day: 1, category: "unit", catName: "Từ vựng Unit" },
  { id: 12, en: "ethnic",          ipa: "/ˈeθ.nɪk/",       vi: "thuộc về dân tộc",                    day: 1, category: "unit", catName: "Từ vựng Unit" },
  { id: 13, en: "costume",         ipa: "/ˈkɒs.tjuːm/",    vi: "trang phục",                          day: 1, category: "unit", catName: "Từ vựng Unit" },
  { id: 14, en: "stilt house",     ipa: "/ˈstɪlt ˌhaʊs/",  vi: "nhà sàn",                             day: 1, category: "unit", catName: "Từ vựng Unit" },
  { id: 15, en: "festival",        ipa: "/ˈfes.tɪ.vəl/",   vi: "lễ hội",                              day: 1, category: "unit", catName: "Từ vựng Unit" },

  // ── DAY 2 ── Từ để hỏi (Wh-words)
  { id: 16, en: "What",            ipa: "/wɒt/",            vi: "Hỏi cái gì, sự vật, tên gọi",        day: 2, category: "wh",   catName: "Wh-words" },
  { id: 17, en: "When",            ipa: "/wen/",            vi: "Hỏi thời gian, thời điểm",           day: 2, category: "wh",   catName: "Wh-words" },
  { id: 18, en: "Where",           ipa: "/weər/",           vi: "Hỏi địa điểm, nơi chốn",             day: 2, category: "wh",   catName: "Wh-words" },
  { id: 19, en: "How",             ipa: "/haʊ/",            vi: "Hỏi cách thức, phương tiện, tình trạng", day: 2, category: "wh", catName: "Wh-words" },
  { id: 20, en: "Why",             ipa: "/waɪ/",            vi: "Hỏi lý do, nguyên nhân",             day: 2, category: "wh",   catName: "Wh-words" },
  { id: 21, en: "Which",           ipa: "/wɪtʃ/",           vi: "Hỏi sự lựa chọn trong nhóm giới hạn (cái nào, bên nào)", day: 2, category: "wh", catName: "Wh-words" },
  { id: 22, en: "Who",             ipa: "/huː/",            vi: "Hỏi về người (ai)",                  day: 2, category: "wh",   catName: "Wh-words" },
  // ── DAY 2 ── Từ vựng bổ sung
  { id: 23, en: "gong",            ipa: "/ɡɒŋ/",            vi: "cái cồng, cái chiêng",               day: 2, category: "vocab", catName: "Từ vựng" },
  { id: 24, en: "raise",           ipa: "/reɪz/",           vi: "chăn nuôi, nuôi nấng",               day: 2, category: "vocab", catName: "Từ vựng" },
  { id: 25, en: "weave",           ipa: "/wiːv/",           vi: "dệt (vải), đan (lát)",               day: 2, category: "vocab", catName: "Từ vựng" },
  { id: 26, en: "posts",           ipa: "/pəʊsts/",         vi: "cột nhà (nhà sàn)",                  day: 2, category: "vocab", catName: "Từ vựng" },
  { id: 27, en: "weaving",         ipa: "/ˈwiː.vɪŋ/",       vi: "nghề dệt, việc dệt vải / đan lát",   day: 2, category: "vocab", catName: "Từ vựng" },
  { id: 28, en: "fishing",         ipa: "/ˈfɪʃ.ɪŋ/",        vi: "việc đánh bắt cá, câu cá",          day: 2, category: "vocab", catName: "Từ vựng" },
  { id: 29, en: "open fire",       ipa: "/ˈəʊ.pən faɪər/",  vi: "bếp lửa (đốt trực tiếp trên mặt đất/sàn)", day: 2, category: "vocab", catName: "Từ vựng" },
  { id: 30, en: "livestock",       ipa: "/ˈlaɪv.stɒk/",    vi: "gia súc, vật nuôi",                  day: 2, category: "vocab", catName: "Từ vựng" },
  { id: 31, en: "staircase",       ipa: "/ˈsteə.keɪs/",     vi: "cầu thang",                          day: 2, category: "vocab", catName: "Từ vựng" },
  { id: 32, en: "gardening",       ipa: "/ˈɡɑː.dən.ɪŋ/",   vi: "công việc làm vườn",                 day: 2, category: "vocab", catName: "Từ vựng" },
  { id: 33, en: "folk dance",      ipa: "/ˈfəʊk dɑːns/",   vi: "múa dân gian, điệu múa truyền thống", day: 2, category: "vocab", catName: "Từ vựng" },
  { id: 34, en: "minority group",  ipa: "/maɪˈnɒr.ə.ti ɡruːp/", vi: "dân tộc thiểu số",             day: 2, category: "vocab", catName: "Từ vựng" },
  { id: 35, en: "communal house",  ipa: "/ˈkɒm.jʊ.nəl haʊs/",   vi: "nhà rông, nhà sinh hoạt cộng đồng", day: 2, category: "vocab", catName: "Từ vựng" },
  { id: 36, en: "unique features", ipa: "/juːˈniːk ˈfiː.tʃərz/", vi: "những nét đặc trưng độc đáo",  day: 2, category: "vocab", catName: "Từ vựng" },

  // ── DAY 3 ── Cấu trúc liên từ
  { id: 37, en: "Although + S + V",    ipa: "/ɔːlˈðəʊ/",   vi: "Mặc dù",        day: 3, category: "conj", catName: "Liên từ" },
  { id: 38, en: "Though + S + V",      ipa: "/ðəʊ/",        vi: "Mặc dù",        day: 3, category: "conj", catName: "Liên từ" },
  { id: 39, en: "Even though + S + V", ipa: "/ˈiːvən ðəʊ/", vi: "Mặc dù, cho dù", day: 3, category: "conj", catName: "Liên từ" },
  { id: 40, en: "But + S + V",         ipa: "/bʌt/",         vi: "Nhưng",         day: 3, category: "conj", catName: "Liên từ" },
  { id: 41, en: "Despite + N/V-ing",   ipa: "/dɪˈspaɪt/",   vi: "Mặc dù",        day: 3, category: "conj", catName: "Liên từ" },
  { id: 42, en: "In spite of + N/V-ing", ipa: "/ɪn spaɪt ɒv/", vi: "Mặc dù",    day: 3, category: "conj", catName: "Liên từ" },
  { id: 43, en: "Because + S + V",     ipa: "/bɪˈkɒz/",     vi: "Bởi vì",        day: 3, category: "conj", catName: "Liên từ" },
  { id: 44, en: "Because of + N/V-ing", ipa: "/bɪˈkɒz ɒv/", vi: "Bởi vì, do",   day: 3, category: "conj", catName: "Liên từ" },
  {
    id: 45,
    title: "Câu điều kiện loại 1:",
    en: "If + S + V(s/es), S + will/can + V (nguyên thể).",
    speechText: "If plus subject plus verb, subject plus will or can plus verb",
    vi: "Câu điều kiện loại 1",
    details: [
      "Diễn đạt một dự đoán trong tương lai",
      "Diễn đạt gợi ý hoặc lời khuyên",
      "Diễn đạt lời cảnh báo hay hàm ý đe dọa",
      "Diễn đạt một kế hoạch cho tương lai"
    ],
    day: 3,
    category: "grammar",
    catName: "Ngữ pháp",
    isGrammar: true
  },

  // ── DAY 4 ── Từ vựng
  { id: 46, en: "tradition",        ipa: "/trəˈdɪʃ.ən/",           vi: "truyền thống",                    day: 4, category: "vocab", catName: "Từ vựng" },
  { id: 47, en: "admire",           ipa: "/ədˈmaɪər/",             vi: "ngưỡng mộ",                       day: 4, category: "vocab", catName: "Từ vựng" },
  { id: 48, en: "chase",            ipa: "/tʃeɪs/",                vi: "xua đuổi, đuổi theo",             day: 4, category: "vocab", catName: "Từ vựng" },
  { id: 49, en: "pray",             ipa: "/preɪ/",                 vi: "cầu nguyện",                      day: 4, category: "vocab", catName: "Từ vựng" },
  { id: 50, en: "place",            ipa: "/pleɪs/",                vi: "đặt, để",                         day: 4, category: "vocab", catName: "Từ vựng" },
  { id: 51, en: "favourite",        ipa: "/ˈfeɪ.vər.ɪt/",          vi: "yêu thích",                       day: 4, category: "vocab", catName: "Từ vựng" },
  { id: 52, en: "habit",            ipa: "/ˈhæb.ɪt/",              vi: "thói quen",                       day: 4, category: "vocab", catName: "Từ vựng" },
  { id: 53, en: "ceremony",         ipa: "/ˈser.ə.mə.ni/",         vi: "nghi lễ, buổi lễ",                day: 4, category: "vocab", catName: "Từ vựng" },
  { id: 54, en: "worship",          ipa: "/ˈwɜː.ʃɪp/",             vi: "thờ cúng",                        day: 4, category: "vocab", catName: "Từ vựng" },
  { id: 55, en: "celebration",      ipa: "/ˌsel.ɪˈbreɪ.ʃən/",      vi: "lễ kỷ niệm, sự ăn mừng",         day: 4, category: "vocab", catName: "Từ vựng" },
  { id: 56, en: "ornamental tree",  ipa: "/ˌɔː.nəˈmen.təl triː/", vi: "cây cảnh",                        day: 4, category: "vocab", catName: "Từ vựng" },
  { id: 57, en: "bamboo pole",      ipa: "/bæmˈbuː pəʊl/",         vi: "cây nêu (cột tre)",               day: 4, category: "vocab", catName: "Từ vựng" },
  { id: 58, en: "decorative items", ipa: "/ˈdek.ər.ə.tɪv ˈaɪ.təmz/", vi: "đồ trang trí",                day: 4, category: "vocab", catName: "Từ vựng" },
  { id: 59, en: "blooming flowers", ipa: "/ˈbluː.mɪŋ ˈflaʊ.ərz/",  vi: "hoa nở",                         day: 4, category: "vocab", catName: "Từ vựng" },
  { id: 60, en: "communal house",   ipa: "/ˈkɒm.jʊ.nəl haʊs/",     vi: "đình làng",                       day: 4, category: "vocab", catName: "Từ vựng" },

  // ── DAY 5 ── Từ vựng
  { id: 61, en: "look forward to",  ipa: "/lʊk ˈfɔː.wəd tuː/",      vi: "mong đợi",                        day: 5, category: "vocab", catName: "Từ vựng" },
  { id: 62, en: "important",        ipa: "/ɪmˈpɔː.tənt/",           vi: "quan trọng",                      day: 5, category: "vocab", catName: "Từ vựng" },
  { id: 63, en: "gather",           ipa: "/ˈɡæð.ər/",               vi: "tụ tập, tập hợp",                 day: 5, category: "vocab", catName: "Từ vựng" },
  { id: 64, en: "special",          ipa: "/ˈspeʃ.əl/",              vi: "đặc biệt",                        day: 5, category: "vocab", catName: "Từ vựng" },
  { id: 65, en: "village",          ipa: "/ˈvɪl.ɪdʒ/",              vi: "ngôi làng",                       day: 5, category: "vocab", catName: "Từ vựng" },
  { id: 66, en: "maintain",         ipa: "/meɪnˈteɪn/",             vi: "duy trì",                         day: 5, category: "vocab", catName: "Từ vựng" },
  { id: 67, en: "sticky rice",      ipa: "/ˈstɪk.i raɪs/",          vi: "xôi, gạo nếp",                    day: 5, category: "vocab", catName: "Từ vựng" },
  { id: 68, en: "steamed chicken",  ipa: "/stiːmd ˈtʃɪk.ɪn/",       vi: "gà hấp",                          day: 5, category: "vocab", catName: "Từ vựng" },
  { id: 69, en: "hold",             ipa: "/həʊld/",                 vi: "tổ chức",                         day: 5, category: "vocab", catName: "Từ vựng" },
  { id: 70, en: "riverside",        ipa: "/ˈrɪv.ə.saɪd/",           vi: "bờ sông, ven sông",               day: 5, category: "vocab", catName: "Từ vựng" },
  { id: 71, en: "boat",             ipa: "/bəʊt/",                  vi: "con thuyền",                      day: 5, category: "vocab", catName: "Từ vựng" },
  { id: 72, en: "river",            ipa: "/ˈrɪv.ər/",               vi: "dòng sông",                       day: 5, category: "vocab", catName: "Từ vựng" },
  { id: 73, en: "jump",             ipa: "/dʒʌmp/",                 vi: "nhảy",                            day: 5, category: "vocab", catName: "Từ vựng" },
  { id: 74, en: "catch",            ipa: "/kætʃ/",                  vi: "bắt lấy, chộp lấy",               day: 5, category: "vocab", catName: "Từ vựng" },

  // ── DAY 7 ── Ngữ pháp: V-ing / to V · So sánh bất quy tắc · Dấu hiệu Future
  { id: 75, en: "Like",  vi: "Thích",      day: 7, layout: "branch2", speechText: "Like",  category: "verb-both", catName: "V-ing / to V" },
  { id: 76, en: "Love",  vi: "Yêu thích",  day: 7, layout: "branch2", speechText: "Love",  category: "verb-both", catName: "V-ing / to V" },
  { id: 77, en: "Hate",  vi: "Ghét",       day: 7, layout: "branch2", speechText: "Hate",  category: "verb-both", catName: "V-ing / to V" },

  { id: 78, en: "enjoy",  vi: "Thích thú, tận hưởng", day: 7, layout: "branch1", form: "V-ing", speechText: "enjoy",  category: "verb-ing", catName: "Chỉ + V-ing" },
  { id: 79, en: "fancy",  vi: "Thích, muốn",          day: 7, layout: "branch1", form: "V-ing", speechText: "fancy",  category: "verb-ing", catName: "Chỉ + V-ing" },
  { id: 80, en: "dislike", vi: "Không thích",         day: 7, layout: "branch1", form: "V-ing", speechText: "dislike", category: "verb-ing", catName: "Chỉ + V-ing" },
  { id: 81, en: "detest",  vi: "Ghét cay ghét đắng",  day: 7, layout: "branch1", form: "V-ing", speechText: "detest",  category: "verb-ing", catName: "Chỉ + V-ing" },

  { id: 82, en: "Good",        comparative: "Better",              superlative: "The best",                         vi: "Tốt / Giỏi", day: 7, layout: "chain", speechText: "Good Better The best",   category: "irregular", catName: "So sánh bất quy tắc" },
  { id: 83, en: "Bad",         comparative: "Worse",               superlative: "The worst",                        vi: "Tệ / Xấu",  day: 7, layout: "chain", speechText: "Bad Worse The worst",    category: "irregular", catName: "So sánh bất quy tắc" },
  { id: 84, en: "Much / Many", comparative: "More",                superlative: "The most",                         vi: "Nhiều",     day: 7, layout: "chain", speechText: "Much Many More The most", category: "irregular", catName: "So sánh bất quy tắc" },
  { id: 85, en: "Little",      comparative: "Less",                superlative: "The least",                        vi: "Ít",        day: 7, layout: "chain", speechText: "Little Less The least",  category: "irregular", catName: "So sánh bất quy tắc" },
  { id: 86, en: "Far",         comparative: "Farther / Further",   superlative: "The farthest / The furthest",      vi: "Xa",        day: 7, layout: "chain", speechText: "Far Farther Further",     category: "irregular", catName: "So sánh bất quy tắc" },

  { id: 87, en: "Tomorrow",     vi: "Ngày mai.",         day: 7, layout: "signal", speechText: "Tomorrow",     category: "future-signal", catName: "Tương lai đơn" },
  { id: 88, en: "Next week",    vi: "Tuần tới.",         day: 7, layout: "signal", speechText: "Next week",    category: "future-signal", catName: "Tương lai đơn" },
  { id: 89, en: "Next month",   vi: "Tháng tới.",        day: 7, layout: "signal", speechText: "Next month",   category: "future-signal", catName: "Tương lai đơn" },
  { id: 90, en: "In the future", vi: "Trong tương lai.", day: 7, layout: "signal", speechText: "In the future", category: "future-signal", catName: "Tương lai đơn" },
  { id: 91, en: "Soon",         vi: "Sớm.",              day: 7, layout: "signal", speechText: "Soon",         category: "future-signal", catName: "Tương lai đơn" },

  // ── DAY 8 ── Liên từ FANBOYS
  { id: 92, en: "For", ipa: "/fɔːr/", vi: "Vì, bởi vì", day: 8, category: "conj", catName: "Liên từ FANBOYS" },
  { id: 93, en: "And", ipa: "/ænd/", vi: "Và", day: 8, category: "conj", catName: "Liên từ FANBOYS" },
  { id: 94, en: "Nor", ipa: "/nɔːr/", vi: "Cũng không", day: 8, category: "conj", catName: "Liên từ FANBOYS" },
  { id: 95, en: "But", ipa: "/bʌt/", vi: "Nhưng", day: 8, category: "conj", catName: "Liên từ FANBOYS" },
  { id: 96, en: "Or", ipa: "/ɔːr/", vi: "Hoặc", day: 8, category: "conj", catName: "Liên từ FANBOYS" },
  { id: 97, en: "So", ipa: "/səʊ/", vi: "Vì thế", day: 8, category: "conj", catName: "Liên từ FANBOYS" },

  // ── DAY 9 ── Dấu hiệu nhận biết thì
  { id: 98,  en: "everyday",      ipa: "/ˌev.riˈdeɪ/",          vi: "Hàng ngày",        day: 9, category: "signal", catName: "Hiện tại đơn" },
  { id: 99,  en: "always",        ipa: "/ˈɔːl.weɪz/",           vi: "Luôn luôn",        day: 9, category: "signal", catName: "Hiện tại đơn" },
  { id: 100, en: "often",         ipa: "/ˈɒf.ən/",              vi: "Thường xuyên",     day: 9, category: "signal", catName: "Hiện tại đơn" },
  { id: 101, en: "usually",       ipa: "/ˈjuː.ʒu.ə.li/",        vi: "Thường",           day: 9, category: "signal", catName: "Hiện tại đơn" },
  { id: 102, en: "sometimes",     ipa: "/ˈsʌm.taɪmz/",          vi: "Thỉnh thoảng",     day: 9, category: "signal", catName: "Hiện tại đơn" },
  { id: 103, en: "never",         ipa: "/ˈnev.ər/",             vi: "Không bao giờ",    day: 9, category: "signal", catName: "Hiện tại đơn" },
  { id: 104, en: "rarely",        ipa: "/ˈreə.li/",             vi: "Hiếm khi",         day: 9, category: "signal", catName: "Hiện tại đơn" },
  { id: 105, en: "frequently",    ipa: "/ˈfriː.kwənt.li/",      vi: "Thường xuyên",     day: 9, category: "signal", catName: "Hiện tại đơn" },

  { id: 106, en: "now",           ipa: "/naʊ/",                 vi: "Bây giờ",          day: 9, category: "signal", catName: "Hiện tại tiếp diễn" },
  { id: 107, en: "at the moment", ipa: "/æt ðə ˈməʊ.mənt/",     vi: "Ngay lúc này",     day: 9, category: "signal", catName: "Hiện tại tiếp diễn" },
  { id: 108, en: "at present",    ipa: "/æt ˈprez.ənt/",        vi: "Hiện nay",         day: 9, category: "signal", catName: "Hiện tại tiếp diễn" },
  { id: 109, en: "Look!",         ipa: "/lʊk/",                 vi: "Nhìn kìa!",        day: 9, category: "signal", catName: "Hiện tại tiếp diễn" },
  { id: 110, en: "Be quiet!",     ipa: "/bi ˈkwaɪ.ət/",         vi: "Im lặng!",         day: 9, category: "signal", catName: "Hiện tại tiếp diễn" },
  { id: 111, en: "Be careful!",   ipa: "/bi ˈkeə.fəl/",         vi: "Cẩn thận!",        day: 9, category: "signal", catName: "Hiện tại tiếp diễn" },

  { id: 112, en: "yesterday",     ipa: "/ˈjest.ə.deɪ/",         vi: "Hôm qua",          day: 9, category: "signal", catName: "Quá khứ đơn" },
  { id: 113, en: "last time",     ipa: "/lɑːst taɪm/",          vi: "Lần trước",        day: 9, category: "signal", catName: "Quá khứ đơn" },
  { id: 114, en: "ago",           ipa: "/əˈɡəʊ/",               vi: "Cách đây",         day: 9, category: "signal", catName: "Quá khứ đơn" },
  { id: 115, en: "in 1970",       ipa: "/ɪn ˌnaɪn.tiːn ˈsev.ən.ti/", vi: "Năm 1970",    day: 9, category: "signal", catName: "Quá khứ đơn" },
  { id: 116, en: "in June",       ipa: "/ɪn dʒuːn/",            vi: "Tháng Sáu",        day: 9, category: "signal", catName: "Quá khứ đơn" },

  // ── DAY 10 ── Tính từ
  { id: 117, en: "beautiful",   ipa: "/ˈbjuː.tɪ.fəl/",   vi: "Xinh đẹp",     day: 10, category: "adj", catName: "Tính từ" },
  { id: 118, en: "nice",        ipa: "/naɪs/",           vi: "Tốt, dễ chịu", day: 10, category: "adj", catName: "Tính từ" },
  { id: 119, en: "quiet",       ipa: "/ˈkwaɪ.ət/",       vi: "Yên tĩnh",     day: 10, category: "adj", catName: "Tính từ" },
  { id: 120, en: "noisy",       ipa: "/ˈnɔɪ.zi/",        vi: "Ồn ào",        day: 10, category: "adj", catName: "Tính từ" },
  { id: 121, en: "friendly",    ipa: "/ˈfrend.li/",      vi: "Thân thiện",   day: 10, category: "adj", catName: "Tính từ" },
  { id: 122, en: "happy",       ipa: "/ˈhæp.i/",         vi: "Vui vẻ",       day: 10, category: "adj", catName: "Tính từ" },
  { id: 123, en: "sad",         ipa: "/sæd/",            vi: "Buồn",         day: 10, category: "adj", catName: "Tính từ" },
  { id: 124, en: "lazy",        ipa: "/ˈleɪ.zi/",        vi: "Lười biếng",   day: 10, category: "adj", catName: "Tính từ" },
  { id: 125, en: "bad",         ipa: "/bæd/",            vi: "Xấu, tệ",      day: 10, category: "adj", catName: "Tính từ" },
  { id: 126, en: "big",         ipa: "/bɪɡ/",            vi: "To, lớn",      day: 10, category: "adj", catName: "Tính từ" },
  { id: 127, en: "small",       ipa: "/smɔːl/",          vi: "Nhỏ",          day: 10, category: "adj", catName: "Tính từ" },
  { id: 128, en: "clean",       ipa: "/kliːn/",          vi: "Sạch sẽ",      day: 10, category: "adj", catName: "Tính từ" },
  { id: 129, en: "dirty",       ipa: "/ˈdɜː.ti/",        vi: "Bẩn",          day: 10, category: "adj", catName: "Tính từ" },
  { id: 130, en: "busy",        ipa: "/ˈbɪz.i/",         vi: "Bận rộn",      day: 10, category: "adj", catName: "Tính từ" },
  { id: 131, en: "interesting", ipa: "/ˈɪn.trə.stɪŋ/",   vi: "Thú vị",       day: 10, category: "adj", catName: "Tính từ" },

  // ── DAY 11 ── Động từ + adj · Trạng từ tần suất · Mạo từ a/an · Trạng từ liên kết
  { id: 132, en: "keep + adj",   ipa: "/kiːp/",            vi: "Giữ, vẫn (ở trạng thái)", day: 11, speechText: "keep",   category: "linking", catName: "Động từ + adj" },
  { id: 133, en: "seem + adj",   ipa: "/siːm/",            vi: "Dường như, có vẻ",       day: 11, speechText: "seem",   category: "linking", catName: "Động từ + adj" },
  { id: 134, en: "look + adj",   ipa: "/lʊk/",             vi: "Trông có vẻ",            day: 11, speechText: "look",   category: "linking", catName: "Động từ + adj" },
  { id: 135, en: "feel + adj",   ipa: "/fiːl/",            vi: "Cảm thấy",               day: 11, speechText: "feel",   category: "linking", catName: "Động từ + adj" },
  { id: 136, en: "taste + adj",  ipa: "/teɪst/",           vi: "Có vị",                  day: 11, speechText: "taste",  category: "linking", catName: "Động từ + adj" },
  { id: 137, en: "sound + adj",  ipa: "/saʊnd/",           vi: "Nghe có vẻ",             day: 11, speechText: "sound",  category: "linking", catName: "Động từ + adj" },
  { id: 138, en: "get + adj",    ipa: "/ɡet/",             vi: "Trở nên",                day: 11, speechText: "get",    category: "linking", catName: "Động từ + adj" },
  { id: 139, en: "become + adj", ipa: "/bɪˈkʌm/",          vi: "Trở nên, trở thành",     day: 11, speechText: "become", category: "linking", catName: "Động từ + adj" },

  { id: 140, en: "frequently",   ipa: "/ˈfriː.kwənt.li/",  vi: "Thường xuyên",           day: 11, category: "signal", catName: "Trạng từ tần suất" },
  { id: 141, en: "rarely",       ipa: "/ˈreə.li/",         vi: "Hiếm khi",               day: 11, category: "signal", catName: "Trạng từ tần suất" },

  { id: 142, en: "university",   ipa: "/ˌjuː.nɪˈvɜː.sə.ti/", vi: "Trường đại học",       day: 11, category: "article", catName: "Mạo từ a / an" },
  { id: 143, en: "hour",         ipa: "/ˈaʊ.ər/",          vi: "Giờ, tiếng đồng hồ",     day: 11, category: "article", catName: "Mạo từ a / an" },

  { id: 144, en: "however",      ipa: "/haʊˈev.ər/",       vi: "Tuy nhiên",              day: 11, category: "conj", catName: "Trạng từ liên kết" },
  { id: 145, en: "therefore",    ipa: "/ˈðeə.fɔːr/",       vi: "Do đó, vì vậy",          day: 11, category: "conj", catName: "Trạng từ liên kết" },
  { id: 146, en: "otherwise",    ipa: "/ˈʌð.ə.waɪz/",      vi: "Nếu không thì",          day: 11, category: "conj", catName: "Trạng từ liên kết" },

  // ── DAY 12 ── Từ vựng A1
  { id: 147, en: "Prefer",  vi: "Thích hơn",  day: 12, layout: "branch2", speechText: "Prefer",  category: "verb-both", catName: "V-ing / to V" },
  { id: 148, en: "website",   ipa: "/ˈweb.saɪt/",      vi: "Trang web",           day: 12, category: "vocab", catName: "Từ vựng A1" },
  { id: 149, en: "message",   ipa: "/ˈmes.ɪdʒ/",       vi: "Tin nhắn",            day: 12, category: "vocab", catName: "Từ vựng A1" },
  { id: 150, en: "garden",    ipa: "/ˈɡɑː.dən/",       vi: "Khu vườn",            day: 12, category: "vocab", catName: "Từ vựng A1" },
  { id: 151, en: "farm",      ipa: "/fɑːm/",           vi: "Nông trại",           day: 12, category: "vocab", catName: "Từ vựng A1" },
  { id: 152, en: "farmer",    ipa: "/ˈfɑː.mər/",       vi: "Nông dân",            day: 12, category: "vocab", catName: "Từ vựng A1" },
  { id: 153, en: "field",     ipa: "/fiːld/",          vi: "Cánh đồng",           day: 12, category: "vocab", catName: "Từ vựng A1" },
  { id: 154, en: "rice",      ipa: "/raɪs/",           vi: "Lúa, gạo",            day: 12, category: "vocab", catName: "Từ vựng A1" },
  { id: 155, en: "family",    ipa: "/ˈfæm.əl.i/",      vi: "Gia đình",            day: 12, category: "vocab", catName: "Từ vựng A1" },
  { id: 156, en: "friend",    ipa: "/frend/",          vi: "Bạn",                 day: 12, category: "vocab", catName: "Từ vựng A1" },
  { id: 157, en: "club",      ipa: "/klʌb/",           vi: "Câu lạc bộ",          day: 12, category: "vocab", catName: "Từ vựng A1" },
  { id: 158, en: "sport",     ipa: "/spɔːt/",          vi: "Thể thao",            day: 12, category: "vocab", catName: "Từ vựng A1" },
  { id: 159, en: "healthy",   ipa: "/ˈhel.θi/",        vi: "Khỏe mạnh",           day: 12, category: "vocab", catName: "Từ vựng A1" },
  { id: 160, en: "holiday",   ipa: "/ˈhɒl.ə.deɪ/",     vi: "Kỳ nghỉ",             day: 12, category: "vocab", catName: "Từ vựng A1" },
  { id: 161, en: "weekend",   ipa: "/ˌwiːkˈend/",      vi: "Cuối tuần",           day: 12, category: "vocab", catName: "Từ vựng A1" },

  // ── DAY 13 ── Từ vựng A1
  { id: 162, en: "cinema",      ipa: "/ˈsɪn.ə.mə/",      vi: "Rạp chiếu phim",     day: 13, category: "vocab", catName: "Từ vựng A1" },
  { id: 163, en: "park",        ipa: "/pɑːk/",           vi: "Công viên",          day: 13, category: "vocab", catName: "Từ vựng A1" },
  { id: 164, en: "house",       ipa: "/haʊs/",           vi: "Ngôi nhà",           day: 13, category: "vocab", catName: "Từ vựng A1" },
  { id: 165, en: "mountain",    ipa: "/ˈmaʊn.tɪn/",      vi: "Ngọn núi",           day: 13, category: "vocab", catName: "Từ vựng A1" },
  { id: 166, en: "culture",     ipa: "/ˈkʌl.tʃər/",      vi: "Văn hóa",            day: 13, category: "vocab", catName: "Từ vựng A1" },
  { id: 167, en: "dance",       ipa: "/dɑːns/",          vi: "Múa, nhảy",          day: 13, category: "vocab", catName: "Từ vựng A1" },
  { id: 168, en: "song",        ipa: "/sɒŋ/",            vi: "Bài hát",            day: 13, category: "vocab", catName: "Từ vựng A1" },
  { id: 169, en: "food",        ipa: "/fuːd/",           vi: "Thức ăn",            day: 13, category: "vocab", catName: "Từ vựng A1" },
  { id: 170, en: "flower",      ipa: "/ˈflaʊ.ər/",       vi: "Hoa",                day: 13, category: "vocab", catName: "Từ vựng A1" },
  { id: 171, en: "tree",        ipa: "/triː/",           vi: "Cây",                day: 13, category: "vocab", catName: "Từ vựng A1" },
  { id: 172, en: "group",       ipa: "/ɡruːp/",          vi: "Nhóm",               day: 13, category: "vocab", catName: "Từ vựng A1" },
  { id: 173, en: "music",       ipa: "/ˈmjuː.zɪk/",      vi: "Âm nhạc",            day: 13, category: "vocab", catName: "Từ vựng A1" },
  { id: 174, en: "community",   ipa: "/kəˈmjuː.nə.ti/",  vi: "Cộng đồng",          day: 13, category: "vocab", catName: "Từ vựng A1" },
  { id: 175, en: "countryside", ipa: "/ˈkʌn.tri.saɪd/",  vi: "Nông thôn",          day: 13, category: "vocab", catName: "Từ vựng A1" },
  { id: 176, en: "cycle",       ipa: "/ˈsaɪ.kəl/",       vi: "Đạp xe (bike)",      day: 13, category: "vocab", catName: "Từ vựng A1" },
];

// Review sets (UI Day 6 = data day 7)
const REVIEW_SETS = {
  review:  { days: [1, 2, 3],       label: "Review (1,2,3)" },
  review2: { days: [8, 7, 5, 4],    label: "Review (8,6,5,4)" },
  review3: { days: [9, 10],         label: "Review (9,10)" },
};

function isReviewMode(day = currentDay) {
  return Object.prototype.hasOwnProperty.call(REVIEW_SETS, day);
}

function getReviewDays(day = currentDay) {
  return REVIEW_SETS[day]?.days || [];
}

function shuffleArray(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function buildReviewDeck(dayKey, keyword = "") {
  const days = getReviewDays(dayKey);
  const q = keyword.toLowerCase().trim();
  const filtered = rawVocabData.filter(item => {
    if (!days.includes(item.day)) return false;
    if (!q) return true;
    return item.en.toLowerCase().includes(q) ||
      item.vi.toLowerCase().includes(q) ||
      (item.title && item.title.toLowerCase().includes(q)) ||
      (item.details && item.details.some(d => d.toLowerCase().includes(q)));
  });
  // Mặc định xáo trộn lộn xộn; khi đang tìm kiếm thì giữ thứ tự day
  if (!q) return shuffleArray(filtered);
  return filtered.sort((a, b) => days.indexOf(a.day) - days.indexOf(b.day) || a.id - b.id);
}

/** Hiển thị số ngày đúng với pill (data day 7 = Day 6 trên UI) */
function displayDayNum(dayNum) {
  return dayNum === 7 ? 6 : dayNum;
}

// Day config
const DAY_CONFIG = {
  all:     { label: "Tất cả",  count: rawVocabData.length },
  1:       { label: "📅 Day 1", count: rawVocabData.filter(w => w.day === 1).length },
  2:       { label: "📅 Day 2", count: rawVocabData.filter(w => w.day === 2).length },
  3:       { label: "📅 Day 3", count: rawVocabData.filter(w => w.day === 3).length },
  4:       { label: "📅 Day 4", count: rawVocabData.filter(w => w.day === 4).length },
  5:       { label: "📅 Day 5", count: rawVocabData.filter(w => w.day === 5).length },
  7:       { label: "📅 Day 6", count: rawVocabData.filter(w => w.day === 7).length },
  8:       { label: "📅 Day 8", count: rawVocabData.filter(w => w.day === 8).length },
  9:       { label: "📅 Day 9", count: rawVocabData.filter(w => w.day === 9).length },
  10:      { label: "📅 Day 10", count: rawVocabData.filter(w => w.day === 10).length },
  11:      { label: "📅 Day 11", count: rawVocabData.filter(w => w.day === 11).length },
  12:      { label: "📅 Day 12", count: rawVocabData.filter(w => w.day === 12).length },
  13:      { label: "📅 Day 13", count: rawVocabData.filter(w => w.day === 13).length },
  review:  { label: "🃏 Review (1,2,3)",   count: rawVocabData.filter(w => [1, 2, 3].includes(w.day)).length },
  review2: { label: "🃏 Review (8,6,5,4)", count: rawVocabData.filter(w => [4, 5, 7, 8].includes(w.day)).length },
  review3: { label: "🃏 Review (9,10)",    count: rawVocabData.filter(w => [9, 10].includes(w.day)).length },
};

// ===== STATE =====
let currentList   = [...rawVocabData];
let currentDay    = "all";
let currentAudio  = null;
let playbackSpeed = 1.0;
let isPlayingAll  = false;
let playAllIndex  = 0;
let speakSessionId = 0;
let pinnedVoice   = null;

// Flashcard Review State
let flashcardDeck = buildReviewDeck("review");
let flashcardIndex = 0;
let isCardFlipped = false;

// ===== DOM REFS =====
const container      = document.getElementById("cardContainer");
const searchInput    = document.getElementById("searchInput");
const clearSearchBtn = document.getElementById("clearSearchBtn");
const dayPills       = document.querySelectorAll(".day-pills .pill");
const homeBtn        = document.getElementById("homeBtn");
const btnLearn       = document.getElementById("btnLearn");
const btnReview      = document.getElementById("btnReview");
let appMode          = "home";
const speedToggleBtn = document.getElementById("speedToggleBtn");
const speedText      = document.getElementById("speedText");
const speedBadge     = document.getElementById("speedBadge");
const playAllBtn     = document.getElementById("playAllBtn");
const shuffleBtn     = document.getElementById("shuffleBtn");
const countBadge     = document.getElementById("countBadge");
const toast          = document.getElementById("toast");
const toastMsg       = document.getElementById("toastMsg");

// ===== DAY COLOR MAP =====
const DAY_COLORS = {
  1: { bg: "#fdf2f8", border: "#f9a8d4", text: "#be185d", dot: "#f472b6" },
  2: { bg: "#fce7f3", border: "#f472b6", text: "#9d174d", dot: "#ec4899" },
  3: { bg: "#fbcfe8", border: "#ec4899", text: "#831843", dot: "#db2777" },
  4: { bg: "#fff1f2", border: "#fda4af", text: "#be123c", dot: "#f43f5e" },
  5: { bg: "#fdf2f8", border: "#f9a8d4", text: "#9d174d", dot: "#be185d" },
  7: { bg: "#fdf2f8", border: "#f9a8d4", text: "#be185d", dot: "#ec4899" },
  8: { bg: "#fef2f2", border: "#fca5a5", text: "#b91c1c", dot: "#ef4444" },
  9: { bg: "#fdf2f8", border: "#f9a8d4", text: "#9d174d", dot: "#db2777" },
  10: { bg: "#fff1f2", border: "#fda4af", text: "#be123c", dot: "#f43f5e" },
  11: { bg: "#fce7f3", border: "#f472b6", text: "#9d174d", dot: "#ec4899" },
  12: { bg: "#fff1f2", border: "#fda4af", text: "#be123c", dot: "#f43f5e" },
  13: { bg: "#fdf2f8", border: "#f9a8d4", text: "#be185d", dot: "#ec4899" },
};

// ===== RENDER CARDS =====
function renderList(list) {
  container.innerHTML = "";
  countBadge.textContent = `${list.length} từ`;

  if (list.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <i class="fa-regular fa-folder-open"></i>
        <p>Không tìm thấy từ nào phù hợp</p>
      </div>`;
    return;
  }

  // Group by day for section headers
  const groups = {};
  list.forEach(item => {
    if (!groups[item.day]) groups[item.day] = [];
    groups[item.day].push(item);
  });

  Object.keys(groups).sort().forEach(day => {
    const dayNum = Number(day);
    const col = DAY_COLORS[dayNum] || DAY_COLORS[1];

    // Section header
    const header = document.createElement("div");
    header.className = "day-section-header";
    header.style.cssText = `background:${col.bg}; border-color:${col.border}; color:${col.text};`;
    header.innerHTML = `
      <span class="day-dot" style="background:${col.dot}"></span>
      <span>Day ${displayDayNum(dayNum)}</span>
      <span class="day-word-count">${groups[day].length} từ</span>
    `;
    container.appendChild(header);

    // Cards for this day
    groups[day].forEach(item => {
      const card = document.createElement("div");
      const layoutClass = item.layout ? `layout-${item.layout}` : "";
      card.className = `vocab-card ${item.isGrammar ? "grammar-card" : ""} ${layoutClass}`.trim();
      card.id = `card-${item.id}`;
      card.setAttribute("data-word", item.en);
      card.style.setProperty("--day-dot", col.dot);
      card.innerHTML = buildCardHTML(item);
      card.addEventListener("click", () => {
        triggerHaptic();
        speakWord(item.speechText || item.en, item.id);
      });
      container.appendChild(card);
    });
  });
}

function buildCardHTML(item) {
  if (item.layout === "branch2") {
    return `
      <div class="teal-body">
        <div class="teal-verb">${item.en}</div>
        <div class="branch-fork" aria-hidden="true">
          <div class="branch-line up"><span class="branch-arrow">↗</span><span class="branch-label">V-ing</span></div>
          <div class="branch-line down"><span class="branch-arrow">↘</span><span class="branch-label">to V</span></div>
        </div>
        <div class="teal-vi">${item.vi}</div>
      </div>
      <div class="card-action">
        <button class="btn-speaker teal-speaker" aria-label="Phát âm ${item.en}">
          <i class="fa-solid fa-volume-high"></i>
        </button>
      </div>`;
  }

  if (item.layout === "branch1") {
    return `
      <div class="teal-body">
        <div class="teal-verb">${item.en}</div>
        <div class="branch-single" aria-hidden="true">
          <span class="branch-arrow">→</span>
          <span class="branch-label">${item.form || "V-ing"}</span>
        </div>
        <div class="teal-vi">${item.vi}</div>
      </div>
      <div class="card-action">
        <button class="btn-speaker teal-speaker" aria-label="Phát âm ${item.en}">
          <i class="fa-solid fa-volume-high"></i>
        </button>
      </div>`;
  }

  if (item.layout === "chain") {
    return `
      <div class="teal-body chain-body">
        <div class="chain-flow">
          <span class="chain-word root">${item.en}</span>
          <span class="chain-arrow">→</span>
          <span class="chain-word">${item.comparative}</span>
          <span class="chain-arrow">→</span>
          <span class="chain-word">${item.superlative}</span>
        </div>
        <div class="teal-vi chain-vi">${item.vi}</div>
      </div>
      <div class="card-action">
        <button class="btn-speaker teal-speaker" aria-label="Phát âm ${item.en}">
          <i class="fa-solid fa-volume-high"></i>
        </button>
      </div>`;
  }

  if (item.layout === "signal") {
    return `
      <div class="signal-row">
        <span class="signal-en">${item.en}</span>
        <span class="signal-sep">:</span>
        <span class="signal-vi">${item.vi}</span>
      </div>
      <div class="card-action">
        <button class="btn-speaker signal-speaker" aria-label="Phát âm ${item.en}">
          <i class="fa-solid fa-volume-high"></i>
        </button>
      </div>`;
  }

  return `
    <div class="card-left">
      ${item.title ? `<div class="grammar-title">${item.title}</div>` : ""}
      <div class="word-row">
        <span class="word-en ${item.isGrammar ? "grammar-en" : ""}">${item.en}</span>
      </div>
      ${item.details ? `
        <ul class="grammar-details">
          ${item.details.map(d => `<li>${d}</li>`).join("")}
        </ul>
      ` : ""}
      ${!item.isGrammar ? `<div class="word-vi">${item.vi}</div>` : ""}
    </div>
    <div class="card-action">
      <button class="btn-speaker" aria-label="Phát âm ${item.en}">
        <i class="fa-solid fa-volume-high"></i>
      </button>
    </div>`;
}

// ===== HAPTIC =====
function triggerHaptic() {
  if (window.navigator && window.navigator.vibrate) window.navigator.vibrate(30);
}

// ===== TOAST =====
function showToast(text) {
  toastMsg.textContent = text;
  toast.classList.add("show");
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove("show"), 1600);
}

// ===== SPEAK (Chỉ dùng 1 giọng đọc thống nhất) =====
function speakWord(text, cardId, onEndedCallback) {
  const mySessionId = ++speakSessionId;

  if (currentAudio) {
    currentAudio.onended = null;
    currentAudio.onerror = null;
    currentAudio.pause();
    currentAudio.currentTime = 0;
  }
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();

  document.querySelectorAll(".vocab-card").forEach(c => c.classList.remove("playing"));
  const activeCard = document.getElementById(`card-${cardId}`);
  if (activeCard) {
    activeCard.classList.add("playing");
    if (isPlayingAll) activeCard.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  showToast(`Đang đọc: "${text}"`);

  const onFinish = () => {
    if (mySessionId !== speakSessionId) return;
    if (activeCard) activeCard.classList.remove("playing");
    if (onEndedCallback) onEndedCallback();
  };

  // Mobile browsers only allow speech inside the tap handler, so it must run synchronously here.
  if (IS_MOBILE && "speechSynthesis" in window) {
    speakWithWebSpeech(text, onFinish, mySessionId, () => playGoogleTts(text, onFinish, mySessionId, null));
    return;
  }

  playGoogleTts(text, onFinish, mySessionId, () => speakWithWebSpeech(text, onFinish, mySessionId, onFinish));
}

function playGoogleTts(text, onFinish, sessionId, onFail) {
  const ttsUrl = `https://translate.google.com/translate_tts?ie=UTF-8&tl=en-US&client=tw-ob&q=${encodeURIComponent(text)}`;
  currentAudio = new Audio();
  currentAudio.referrerPolicy = "no-referrer";
  currentAudio.src = ttsUrl;
  currentAudio.playbackRate = playbackSpeed;

  const fail = () => {
    if (sessionId !== speakSessionId) return;
    if (onFail) onFail(); else onFinish();
  };

  currentAudio.onended = onFinish;
  currentAudio.onerror = fail;

  const p = currentAudio.play();
  if (p !== undefined) {
    p.catch((err) => {
      if (err && err.name === "AbortError") return;
      fail();
    });
  }
}

// ===== FALLBACK (Ghim cố định 1 giọng duy nhất) =====
function getPinnedVoice() {
  if (pinnedVoice) return pinnedVoice;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;
  pinnedVoice =
    voices.find(v => v.name === "Google US English") ||
    voices.find(v => v.name.includes("Google") && v.lang === "en-US") ||
    voices.find(v => v.lang === "en-US") ||
    voices.find(v => v.lang.startsWith("en")) ||
    null;
  return pinnedVoice;
}

let activeUtterance = null;

function speakWithWebSpeech(text, onEnd, sessionId, onFail) {
  if (sessionId !== speakSessionId) return;
  if (!("speechSynthesis" in window)) { (onFail || onEnd)(); return; }
  const synth = window.speechSynthesis;
  const utt = new SpeechSynthesisUtterance(text);
  utt.lang = "en-US";
  utt.rate = playbackSpeed;
  const v = getPinnedVoice();
  if (v) utt.voice = v;
  utt.onend = () => { if (sessionId === speakSessionId && onEnd) onEnd(); };
  utt.onerror = (e) => {
    if (sessionId !== speakSessionId) return;
    if (e && (e.error === "interrupted" || e.error === "canceled")) return;
    (onFail || onEnd)();
  };
  // Chrome can garbage-collect an unreferenced utterance before onend fires.
  activeUtterance = utt;
  if (synth.paused) synth.resume();
  synth.speak(utt);
}

const IS_MOBILE =
  /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) ||
  (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

// iOS keeps speech locked until the first utterance is spoken from a user gesture.
function unlockSpeech() {
  if (!("speechSynthesis" in window)) return;
  const u = new SpeechSynthesisUtterance(" ");
  u.volume = 0;
  window.speechSynthesis.speak(u);
}
if (IS_MOBILE) {
  document.addEventListener("touchend", unlockSpeech, { once: true, passive: true });
}

// ===== FLASHCARD REVIEW =====
function renderFlashcardView() {
  container.innerHTML = "";
  countBadge.textContent = `${flashcardDeck.length} thẻ`;

  if (flashcardDeck.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <i class="fa-regular fa-folder-open"></i>
        <p>Không có thẻ nào phù hợp với tìm kiếm</p>
      </div>`;
    return;
  }

  // Giới hạn index an toàn
  if (flashcardIndex >= flashcardDeck.length) flashcardIndex = flashcardDeck.length - 1;
  if (flashcardIndex < 0) flashcardIndex = 0;

  const item = flashcardDeck[flashcardIndex];

  const wrapper = document.createElement("div");
  wrapper.className = "flashcard-wrapper";

  wrapper.innerHTML = `
    <div class="flashcard-scene" id="fcScene" title="Chạm để lật xem nghĩa">
      <div class="flashcard-card ${isCardFlipped ? "is-flipped" : ""}" id="flashcardCard">
        <!-- Mặt trước (Tiếng Anh) -->
        <div class="flashcard-face flashcard-front" id="fcFrontFace">
          <div class="fc-face-top">
            <span class="fc-side-badge en"><i class="fa-solid fa-font"></i> Tiếng Anh</span>
            <button class="fc-speaker-btn" id="fcFrontSpeaker" title="Nghe phát âm" aria-label="Nghe phát âm">
              <i class="fa-solid fa-volume-high"></i>
            </button>
          </div>
          <div class="fc-face-body">
            ${item.title ? `<div class="fc-grammar-title">${item.title}</div>` : ""}
            <div class="fc-word-en ${item.isGrammar ? "is-grammar" : ""}">${item.en}</div>
          </div>
          <div class="fc-face-foot">
            <i class="fa-solid fa-arrow-rotate-right"></i>
            <span>Chạm để lật xem nghĩa tiếng Việt</span>
          </div>
        </div>

        <!-- Mặt sau (Tiếng Việt) -->
        <div class="flashcard-face flashcard-back">
          <div class="fc-face-top">
            <span class="fc-side-badge vi"><i class="fa-solid fa-check"></i> Tiếng Việt</span>
            <button class="fc-speaker-btn" id="fcBackSpeaker" title="Nghe lại phát âm" aria-label="Nghe lại phát âm">
              <i class="fa-solid fa-volume-high"></i>
            </button>
          </div>
          <div class="fc-face-body">
            <div class="fc-word-vi">${item.vi}</div>
            ${item.details ? `
              <ul class="fc-grammar-details">
                ${item.details.map(d => `<li>${d}</li>`).join("")}
              </ul>
            ` : ""}
          </div>
          <div class="fc-face-foot">
            <i class="fa-solid fa-arrow-rotate-left"></i>
            <span>Chạm để lật lại tiếng Anh</span>
          </div>
        </div>
      </div>
    </div>

    <div class="fc-nav-controls">
      <button class="fc-ctrl-btn" id="fcPrevBtn" title="Thẻ trước" ${flashcardIndex === 0 ? "disabled" : ""}>
        <i class="fa-solid fa-arrow-left"></i> Trước
      </button>
      <button class="fc-ctrl-btn flip-btn" id="fcFlipBtn" title="Lật thẻ">
        <i class="fa-solid fa-arrows-rotate"></i> Lật thẻ
      </button>
      <button class="fc-ctrl-btn primary" id="fcListenBtn" title="Phát âm từ này">
        <i class="fa-solid fa-volume-high"></i> Nghe
      </button>
      <button class="fc-ctrl-btn" id="fcNextBtn" title="Thẻ tiếp theo" ${flashcardIndex === flashcardDeck.length - 1 ? "disabled" : ""}>
        Tiếp <i class="fa-solid fa-arrow-right"></i>
      </button>
    </div>

    <div class="fc-tools-row">
      <button class="fc-tool-pill" id="fcShuffleBtn" title="Đảo ngẫu nhiên tất cả thẻ trong Review">
        <i class="fa-solid fa-shuffle"></i> Xáo trộn thẻ
      </button>
      <button class="fc-tool-pill" id="fcRestartBtn" title="Quay lại thẻ đầu tiên">
        <i class="fa-solid fa-rotate-left"></i> Về thẻ đầu (#1)
      </button>
      <span class="fc-keyboard-hint"><i class="fa-regular fa-keyboard"></i> ⬅️ / ➡️ / Space</span>
    </div>
  `;

  container.appendChild(wrapper);

  // Gắn sự kiện lật thẻ
  const fcScene = document.getElementById("fcScene");
  const cardElem = document.getElementById("flashcardCard");
  const flipCard = () => {
    triggerHaptic();
    isCardFlipped = !isCardFlipped;
    if (cardElem) {
      cardElem.classList.toggle("is-flipped", isCardFlipped);
    }
  };

  if (fcScene) {
    fcScene.addEventListener("click", (e) => {
      if (e.target.closest(".fc-speaker-btn")) return;
      flipCard();
    });
  }

  const fcFlipBtn = document.getElementById("fcFlipBtn");
  if (fcFlipBtn) fcFlipBtn.addEventListener("click", flipCard);

  // Phát âm
  const speakCurrent = (e) => {
    if (e) e.stopPropagation();
    triggerHaptic();
    const frontFace = document.getElementById("fcFrontFace");
    if (frontFace) frontFace.classList.add("is-playing");
    speakWord(item.speechText || item.en, item.id, () => {
      if (frontFace) frontFace.classList.remove("is-playing");
    });
  };

  const fcFrontSpeaker = document.getElementById("fcFrontSpeaker");
  if (fcFrontSpeaker) fcFrontSpeaker.addEventListener("click", speakCurrent);
  const fcBackSpeaker = document.getElementById("fcBackSpeaker");
  if (fcBackSpeaker) fcBackSpeaker.addEventListener("click", speakCurrent);
  const fcListenBtn = document.getElementById("fcListenBtn");
  if (fcListenBtn) fcListenBtn.addEventListener("click", speakCurrent);

  // Chuyển thẻ Trước / Sau
  const fcPrevBtn = document.getElementById("fcPrevBtn");
  if (fcPrevBtn) {
    fcPrevBtn.addEventListener("click", () => {
      if (flashcardIndex > 0) {
        triggerHaptic();
        flashcardIndex--;
        isCardFlipped = false;
        renderFlashcardView();
      }
    });
  }

  const fcNextBtn = document.getElementById("fcNextBtn");
  if (fcNextBtn) {
    fcNextBtn.addEventListener("click", () => {
      if (flashcardIndex < flashcardDeck.length - 1) {
        triggerHaptic();
        flashcardIndex++;
        isCardFlipped = false;
        renderFlashcardView();
      }
    });
  }

  // Xáo trộn & Bắt đầu lại
  const fcShuffleBtn = document.getElementById("fcShuffleBtn");
  if (fcShuffleBtn) {
    fcShuffleBtn.addEventListener("click", () => {
      triggerHaptic();
      shuffleFlashcards();
    });
  }

  const fcRestartBtn = document.getElementById("fcRestartBtn");
  if (fcRestartBtn) {
    fcRestartBtn.addEventListener("click", () => {
      triggerHaptic();
      flashcardIndex = 0;
      isCardFlipped = false;
      renderFlashcardView();
      showToast("Đã quay về thẻ đầu tiên");
    });
  }

  // Vuốt ngón tay chuyển thẻ trên điện thoại (Touch Swipe)
  let touchStartX = 0;
  let touchStartY = 0;
  if (fcScene) {
    fcScene.addEventListener("touchstart", (e) => {
      touchStartX = e.changedTouches[0].screenX;
      touchStartY = e.changedTouches[0].screenY;
    }, { passive: true });

    fcScene.addEventListener("touchend", (e) => {
      const diffX = e.changedTouches[0].screenX - touchStartX;
      const diffY = e.changedTouches[0].screenY - touchStartY;
      if (Math.abs(diffX) > 45 && Math.abs(diffX) > Math.abs(diffY)) {
        if (diffX < 0 && flashcardIndex < flashcardDeck.length - 1) {
          triggerHaptic();
          flashcardIndex++;
          isCardFlipped = false;
          renderFlashcardView();
        } else if (diffX > 0 && flashcardIndex > 0) {
          triggerHaptic();
          flashcardIndex--;
          isCardFlipped = false;
          renderFlashcardView();
        }
      }
    }, { passive: true });
  }
}

function shuffleFlashcards() {
  shuffleArray(flashcardDeck);
  flashcardIndex = 0;
  isCardFlipped = false;
  renderFlashcardView();
  showToast(`Đã đảo ngẫu nhiên ${flashcardDeck.length} thẻ!`);
}

// ===== FILTER & SEARCH =====
function applyFilter() {
  const keyword = searchInput.value.toLowerCase().trim();
  clearSearchBtn.style.display = keyword ? "block" : "none";

  if (isReviewMode()) {
    flashcardDeck = buildReviewDeck(currentDay, keyword);
    flashcardIndex = 0;
    isCardFlipped = false;
    renderFlashcardView();
    return;
  }

  currentList = rawVocabData.filter(item => {
    const matchDay    = currentDay === "all" || item.day === Number(currentDay);
    const matchSearch = item.en.toLowerCase().includes(keyword) ||
                        item.vi.toLowerCase().includes(keyword) ||
                        (item.title && item.title.toLowerCase().includes(keyword)) ||
                        (item.comparative && item.comparative.toLowerCase().includes(keyword)) ||
                        (item.superlative && item.superlative.toLowerCase().includes(keyword)) ||
                        (item.details && item.details.some(d => d.toLowerCase().includes(keyword)));
    return matchDay && matchSearch;
  });

  renderList(currentList);
}

// ===== PLAY ALL =====
function stopPlayAll() {
  isPlayingAll = false;
  playAllBtn.classList.remove("playing-all");
  playAllBtn.innerHTML = '<i class="fa-solid fa-play"></i> <span>Nghe tất cả</span>';
  if (currentAudio) currentAudio.pause();
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  document.querySelectorAll(".vocab-card").forEach(c => c.classList.remove("playing"));
}

function playNextWord() {
  if (isReviewMode()) {
    if (!isPlayingAll || flashcardIndex >= flashcardDeck.length) { stopPlayAll(); return; }
    const item = flashcardDeck[flashcardIndex];
    speakWord(item.speechText || item.en, item.id, () => {
      if (isPlayingAll && flashcardIndex < flashcardDeck.length - 1) {
        flashcardIndex++;
        isCardFlipped = false;
        renderFlashcardView();
        setTimeout(playNextWord, 700);
      } else {
        stopPlayAll();
      }
    });
    return;
  }

  if (!isPlayingAll || playAllIndex >= currentList.length) { stopPlayAll(); return; }
  const item = currentList[playAllIndex];
  speakWord(item.speechText || item.en, item.id, () => {
    playAllIndex++;
    if (isPlayingAll) setTimeout(playNextWord, 650);
  });
}

function syncChrome() {
  document.body.classList.remove("mode-home", "mode-learn", "mode-review", "mode-review-pick");
  if (appMode === "home") {
    document.body.classList.add("mode-home");
  } else if (appMode === "learn") {
    document.body.classList.add("mode-learn");
  } else if (currentDay === "pick") {
    document.body.classList.add("mode-review", "mode-review-pick");
  } else {
    document.body.classList.add("mode-review");
  }
}

function showHome() {
  appMode = "home";
  if (isPlayingAll) stopPlayAll();
  syncChrome();
}

function activateDay(day) {
  dayPills.forEach(p => {
    p.classList.toggle("active", p.getAttribute("data-day") === day);
  });
  currentDay = day;
  searchInput.value = "";
  clearSearchBtn.style.display = "none";
  if (isPlayingAll) stopPlayAll();
  if (isReviewMode()) {
    flashcardDeck = buildReviewDeck(currentDay);
    flashcardIndex = 0;
    isCardFlipped = false;
  }
  syncChrome();
  applyFilter();
}

function renderReviewPicker() {
  const sets = [
    { day: "review", title: "Review (1, 2, 3)", note: "Ôn Day 1, 2 và 3" },
    { day: "review2", title: "Review (8, 6, 5, 4)", note: "Ôn Day 8, 6, 5 và 4" },
    { day: "review3", title: "Review (9, 10)", note: "Ôn Day 9 và 10" },
  ];
  container.innerHTML = `<div class="review-picker">${sets.map(set => {
    const count = rawVocabData.filter(w => getReviewDays(set.day).includes(w.day)).length;
    return `
      <button class="review-pick-card" type="button" data-review="${set.day}">
        <span class="review-pick-icon"><i class="fa-solid fa-clone"></i></span>
        <span>
          <strong>${set.title}</strong>
          <small>${count} thẻ · ${set.note}</small>
        </span>
      </button>`;
  }).join("")}</div>`;
  countBadge.textContent = "3 bộ";
  container.querySelectorAll("[data-review]").forEach(btn => {
    btn.addEventListener("click", () => {
      triggerHaptic();
      activateDay(btn.getAttribute("data-review"));
    });
  });
}

function enterLearn() {
  appMode = "learn";
  activateDay("all");
}

function enterReview() {
  appMode = "review";
  currentDay = "pick";
  dayPills.forEach(p => p.classList.remove("active"));
  searchInput.value = "";
  clearSearchBtn.style.display = "none";
  if (isPlayingAll) stopPlayAll();
  renderReviewPicker();
  syncChrome();
}

// ===== EVENT LISTENERS =====
searchInput.addEventListener("input", () => {
  if (currentDay === "pick") return;
  applyFilter();
});

clearSearchBtn.addEventListener("click", () => {
  searchInput.value = "";
  applyFilter();
  searchInput.focus();
});

dayPills.forEach(pill => {
  pill.addEventListener("click", () => {
    triggerHaptic();
    activateDay(pill.getAttribute("data-day"));
  });
});

homeBtn.addEventListener("click", () => {
  triggerHaptic();
  showHome();
});
btnLearn.addEventListener("click", () => {
  triggerHaptic();
  enterLearn();
});
btnReview.addEventListener("click", () => {
  triggerHaptic();
  enterReview();
});

speedToggleBtn.addEventListener("click", () => {
  triggerHaptic();
  if (playbackSpeed === 1.0) {
    playbackSpeed = 0.75;
    speedText.textContent = "Tốc độ 0.75x";
    speedBadge.innerHTML = '<i class="fa-solid fa-gauge"></i> <strong>0.75x</strong>';
    speedToggleBtn.classList.add("active");
  } else {
    playbackSpeed = 1.0;
    speedText.textContent = "Tốc độ 1.0x";
    speedBadge.innerHTML = '<i class="fa-solid fa-gauge-high"></i> <strong>1.0x</strong>';
    speedToggleBtn.classList.remove("active");
  }
});

playAllBtn.addEventListener("click", () => {
  triggerHaptic();
  if (currentDay === "pick") return;
  if (isPlayingAll) { stopPlayAll(); return; }
  if (isReviewMode()) {
    if (flashcardDeck.length === 0) return;
    isPlayingAll = true;
    playAllBtn.classList.add("playing-all");
    playAllBtn.innerHTML = '<i class="fa-solid fa-pause"></i> <span>Tạm dừng</span>';
    playNextWord();
    return;
  }
  if (currentList.length === 0) return;
  isPlayingAll = true;
  playAllBtn.classList.add("playing-all");
  playAllBtn.innerHTML = '<i class="fa-solid fa-pause"></i> <span>Tạm dừng</span>';
  playAllIndex = 0;
  playNextWord();
});

shuffleBtn.addEventListener("click", () => {
  triggerHaptic();
  if (currentDay === "pick") return;
  if (isReviewMode()) {
    shuffleFlashcards();
    return;
  }
  for (let i = currentList.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [currentList[i], currentList[j]] = [currentList[j], currentList[i]];
  }
  renderList(currentList);
  showToast("Đã đảo thứ tự từ vựng!");
});

// Phím tắt bàn phím khi ở chế độ Review
window.addEventListener("keydown", (e) => {
  if (!isReviewMode()) return;
  if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;

  if (e.code === "ArrowLeft") {
    e.preventDefault();
    if (flashcardIndex > 0) {
      flashcardIndex--;
      isCardFlipped = false;
      renderFlashcardView();
    }
  } else if (e.code === "ArrowRight") {
    e.preventDefault();
    if (flashcardIndex < flashcardDeck.length - 1) {
      flashcardIndex++;
      isCardFlipped = false;
      renderFlashcardView();
    }
  } else if (e.code === "Space" || e.code === "ArrowUp" || e.code === "ArrowDown") {
    e.preventDefault();
    isCardFlipped = !isCardFlipped;
    const cardElem = document.getElementById("flashcardCard");
    if (cardElem) cardElem.classList.toggle("is-flipped", isCardFlipped);
  }
});

// ===== INIT =====
if ("speechSynthesis" in window) {
  window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();
}
syncChrome();
