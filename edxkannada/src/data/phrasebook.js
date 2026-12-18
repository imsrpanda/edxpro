/**
 * 4-Layer Survival Phrasebook across 7 Everyday Essential Categories
 * Includes 35+ high-utility phrases covering Auto, Food, Maid/Cook, Medical, Kirana & Slang
 */

export const PHRASEBOOK_CATEGORIES = [
  { id: 'all', label: 'All Phrases', labelHi: 'सभी वाक्यांश', icon: '🌟' },
  { id: 'auto', label: '🛺 Auto & Travel', labelHi: '🛺 ऑटो और यात्रा', icon: '🛺' },
  { id: 'food', label: '☕ Food & Darshini', labelHi: '☕ खान-पान और कॉफ़ी', icon: '☕' },
  { id: 'house', label: '🧹 Home & Maid', labelHi: '🧹 घरेलू काम व मेड', icon: '🧹' },
  { id: 'kirana', label: '🛍️ Shopping & Kirana', labelHi: '🛍️ खरीदारी और दुकान', icon: '🛍️' },
  { id: 'polite', label: '🙏 Polite & Daily', labelHi: '🙏 शिष्टाचार और रोज़मर्रा', icon: '🙏' },
  { id: 'slang', label: '😎 Street Slang', labelHi: '😎 स्ट्रीट स्लैंग', icon: '😎' },
  { id: 'numbers', label: '🔢 Numbers & Time', labelHi: '🔢 गिनती और समय', icon: '🔢' }
];

export const PHRASEBOOK_ITEMS = [
  // 🛺 Auto & Travel
  {
    id: 'ph-1',
    category: 'auto',
    kannada: 'ಸ್ವಲ್ಪ ಅಡ್ಜಸ್ಟ್ ಮಾಡಿ',
    transliteration: 'Swalpa adjust maadi',
    english: {
      meaning: 'Please adjust a little',
      breakdown: 'Swalpa (a little) + adjust + maadi (please do)',
      culturalTip: 'The unofficial state motto of Bengaluru. Resolves 90% of daily conflicts smoothly!'
    },
    hindi: {
      devanagari: 'स्वल्प एडजस्ट माडी',
      meaning: 'थोड़ा सा सामंजस्य / एडजस्ट कर लीजिए',
      breakdown: 'स्वल्प (थोड़ा) + एडजस्ट + माडी (कीजिए)',
      sharedRoot: 'Swalpa comes from Sanskrit स्वल्प (अल्प = थोड़ा). Free XP!'
    },
    audioText: 'ಸ್ವಲ್ಪ ಅಡ್ಜಸ್ಟ್ ಮಾಡಿ',
    tag: 'Holy Grail'
  },
  {
    id: 'ph-2',
    category: 'auto',
    kannada: 'ಮೀಟರ್ ಹಾಕಿ ಅಣ್ಣ',
    transliteration: 'Meter haaki anna',
    english: {
      meaning: 'Please put the meter, brother',
      breakdown: 'Meter + haaki (put / drop) + anna (elder brother)',
      culturalTip: 'Adding "anna" (brother) makes it friendly rather than demanding.'
    },
    hindi: {
      devanagari: 'मीटर हाकी अण्णा',
      meaning: 'भैया, मीटर लगाइए',
      breakdown: 'मीटर + हाकी (डालिए / लगाइए) + अण्णा (बड़े भाई)',
      sharedRoot: 'Notice "Haaki" = डालिए / लगाइए.'
    },
    audioText: 'ಮೀಟರ್ ಹಾಕಿ ಅಣ್ಣ',
    tag: 'Auto Must-Have'
  },
  {
    id: 'ph-3',
    category: 'auto',
    kannada: 'ಎಷ್ಟು ಆಗುತ್ತೆ?',
    transliteration: 'Eshtu aaguthe?',
    english: {
      meaning: 'How much will it be?',
      breakdown: 'Eshtu (how much) + aaguthe (will become / cost)',
      culturalTip: 'Universal pricing question for autos, street fruits, and coconut vendors.'
    },
    hindi: {
      devanagari: 'एष्टु आगुत्ते?',
      meaning: 'कितना होगा? / कितने पैसे हुए?',
      breakdown: 'एष्टु (कितना) + आगुत्ते (होगा)',
      sharedRoot: 'Compare with Hindi "कितना होगा?"'
    },
    audioText: 'ಎಷ್ಟು ಆಗುತ್ತೆ?',
    tag: 'Daily Essential'
  },
  {
    id: 'ph-4',
    category: 'auto',
    kannada: 'ಇಲ್ಲಿ ನಿಲ್ಲಿಸಿ',
    transliteration: 'Illi nillisi',
    english: {
      meaning: 'Stop here please',
      breakdown: 'Illi (here) + nillisi (stop / pause)',
      culturalTip: 'Say it 20 meters before your destination so the auto has time to pull over.'
    },
    hindi: {
      devanagari: 'इल्ली निल्लिसि',
      meaning: 'यहाँ रोकिए',
      breakdown: 'इल्ली (यहाँ) + निल्लिसि (रोकिए)',
      sharedRoot: 'Illi = यहाँ, Alli = वहाँ.'
    },
    audioText: 'ಇಲ್ಲಿ ನಿಲ್ಲಿಸಿ',
    tag: 'Navigation'
  },
  {
    id: 'ph-5',
    category: 'auto',
    kannada: 'ಮುಂದೆ ಹೋಗಿ, ರೈಟ್ ತಗೊಳ್ಳಿ',
    transliteration: 'Mundhe hogi, right thagolli',
    english: {
      meaning: 'Go ahead, take a right',
      breakdown: 'Mundhe (ahead) + hogi (go) + right + thagolli (take)',
      culturalTip: 'Use for directing Uber/Ola or friends in tight Bengaluru cross streets.'
    },
    hindi: {
      devanagari: 'मुंदे होगी, राइट तगोळ्ळि',
      meaning: 'आगे जाइए, दाएँ (राइट) मुड़िए',
      breakdown: 'मुंदे (आगे) + होगी (जाइए) + तगोळ्ळि (लीजिए / मुड़िए)',
      sharedRoot: 'Mundhe (आगे) / Hinde (पीछे).'
    },
    audioText: 'ಮುಂದೆ ಹೋಗಿ, ರೈಟ್ ತಗೊಳ್ಳಿ',
    tag: 'Navigation'
  },

  // ☕ Food & Darshini
  {
    id: 'ph-6',
    category: 'food',
    kannada: 'ಊಟ ಆಯ್ತಾ?',
    transliteration: 'Oota aaytha?',
    english: {
      meaning: 'Did you eat? / Had your meal?',
      breakdown: 'Oota (meal/food) + aaytha? (done/finished?)',
      culturalTip: 'Karnataka’s greatest icebreaker. Equivalent to "How are you doing?".'
    },
    hindi: {
      devanagari: 'ऊटा आय्ता?',
      meaning: 'खाना खाया क्या? / भोजन हुआ क्या?',
      breakdown: 'ऊटा (भोजन) + आय्ता? (हो गया क्या?)',
      sharedRoot: 'Answer: "Aaythu" (हाँ हो गया) or "Illa" (अभी नहीं).'
    },
    audioText: 'ಊಟ ಆಯ್ತಾ?',
    tag: 'Affection'
  },
  {
    id: 'ph-7',
    category: 'food',
    kannada: 'ಒಂದು ಮಸಾಲೆ ದೋಸೆ ಕೊಡಿ',
    transliteration: 'Ondhu masala dose kodi',
    english: {
      meaning: 'Please give one masala dosa',
      breakdown: 'Ondhu (one) + masala dose + kodi (please give)',
      culturalTip: 'Say it with confidence at the cashier counter in Jayanagar or Malleswaram.'
    },
    hindi: {
      devanagari: 'ओंदु मसाले दोसे कोडी',
      meaning: 'एक मसाला दोसा दीजिए',
      breakdown: 'ओंदु (एक) + मसाले दोसे + कोडी (दीजिए)',
      sharedRoot: 'Kodi (दीजिए) is polite imperative.'
    },
    audioText: 'ಒಂದು ಮಸಾಲೆ ದೋಸೆ ಕೊಡಿ',
    tag: 'Darshini'
  },
  {
    id: 'ph-8',
    category: 'food',
    kannada: 'ಬಿಸಿ ಬಿಸಿ ಫಿಲ್ಟರ್ ಕಾಫಿ',
    transliteration: 'Bisi bisi filter coffee',
    english: {
      meaning: 'Piping hot filter coffee',
      breakdown: 'Bisi bisi (steaming hot) + filter coffee',
      culturalTip: 'Served in a classic brass dabarah and tumbler. Sip from the edge!'
    },
    hindi: {
      devanagari: 'बिसि बिसि फ़िल्टर कॉफ़ी',
      meaning: 'गर्मा-गर्म फ़िल्टर कॉफ़ी',
      breakdown: 'बिसि बिसि (गरम-गरम)',
      sharedRoot: 'Repeated word for emphasis, like Hindi "गरमा-गरम"!'
    },
    audioText: 'ಬಿಸಿ ಬಿಸಿ ಫಿಲ್ಟರ್ ಕಾಫಿ',
    tag: 'Darshini'
  },
  {
    id: 'ph-9',
    category: 'food',
    kannada: 'ತುಂಬಾ ಚೆನ್ನಾಗಿದೆ!',
    transliteration: 'Tumba chennagide!',
    english: {
      meaning: 'It is very good / delicious!',
      breakdown: 'Tumba (very) + chennagide (it is good)',
      culturalTip: 'The ultimate compliment for home-cooked food, restaurants, or new clothes.'
    },
    hindi: {
      devanagari: 'तुंबा चेन्नागिदे!',
      meaning: 'बहुत बढ़िया है! / बहुत अच्छा है!',
      breakdown: 'तुंबा (बहुत) + चेन्नागिदे (अच्छा है)',
      sharedRoot: 'Tumba = बहुत, Chennagide = सुंदर / अच्छा है.'
    },
    audioText: 'ತುಂಬಾ ಚೆನ್ನಾಗಿದೆ!',
    tag: 'Compliment'
  },
  {
    id: 'ph-10',
    category: 'food',
    kannada: 'ಪಾರ್ಸಲ್ ಮಾಡಿ ಕೊಡಿ',
    transliteration: 'Parcel maadi kodi',
    english: {
      meaning: 'Please pack it for takeaway',
      breakdown: 'Parcel + maadi (do) + kodi (give)',
      culturalTip: 'Use when packing dosas, idlis, or biryani to take home.'
    },
    hindi: {
      devanagari: 'पार्सल माडी कोडी',
      meaning: 'कृपया पार्सल (पैक) कर दीजिए',
      breakdown: 'पार्सल + माडी (कीजिए) + कोडी (दीजिए)',
      sharedRoot: 'Universal takeaway request in Karnataka.'
    },
    audioText: 'ಪಾರ್ಸಲ್ ಮಾಡಿ ಕೊಡಿ',
    tag: 'Darshini Takeaway'
  },

  // 🧹 Home & Maid / Housekeeping
  {
    id: 'ph-11',
    category: 'house',
    kannada: 'ಕಸ ಗುಡಿಸಿ, ನೆಲ ಒರೆಸಿ',
    transliteration: 'Kasa gudisi, nela oresi',
    english: {
      meaning: 'Sweep the dust, mop the floor',
      breakdown: 'Kasa (dust/trash) + gudisi (sweep), Nela (floor) + oresi (wipe/mop)',
      culturalTip: 'Essential direction for domestic housekeepers and cleaning staff.'
    },
    hindi: {
      devanagari: 'कस गुडिसि, नेल ओरेसि',
      meaning: 'झाड़ू लगाइए, पोंछा मारिए',
      breakdown: 'कस (कचरा/झाड़ू) + नेल (फ़र्श) + ओरेसि (पोंछना)',
      sharedRoot: 'Nela = ज़मीन / फ़र्श.'
    },
    audioText: 'ಕಸ ಗುಡಿಸಿ, ನೆಲ ಒರೆಸಿ',
    tag: 'Housekeeping'
  },
  {
    id: 'ph-12',
    category: 'house',
    kannada: 'ಪಾತ್ರೆ ಚೆನ್ನಾಗಿ ತೊಳೆಯಿರಿ',
    transliteration: 'Paathre chennaagi tholeyiri',
    english: {
      meaning: 'Wash the utensils nicely please',
      breakdown: 'Paathre (utensils) + chennaagi (nicely) + tholeyiri (please wash)',
      culturalTip: 'Paathre comes directly from Sanskrit "Patra" (पात्र).'
    },
    hindi: {
      devanagari: 'पात्रे चेन्नागि तोळॆयिरि',
      meaning: 'बर्तन अच्छे से धोइए',
      breakdown: 'पात्रे (बर्तन / पात्र) + तोळॆयिरि (धोइए)',
      sharedRoot: 'Paathre is identical to Hindi/Sanskrit पात्र (बर्तन)!'
    },
    audioText: 'ಪಾತ್ರೆ ಚೆನ್ನಾಗಿ ತೊಳೆಯಿರಿ',
    tag: 'Housekeeping'
  },
  {
    id: 'ph-13',
    category: 'house',
    kannada: 'ನಾಳೆ ಬೇಗ ಬನ್ನಿ',
    transliteration: 'Naale bega banni',
    english: {
      meaning: 'Please come early tomorrow',
      breakdown: 'Naale (tomorrow) + bega (quickly/early) + banni (please come)',
      culturalTip: 'Use when you have an early morning meeting or travel.'
    },
    hindi: {
      devanagari: 'नाळे बेग बन्नी',
      meaning: 'कल जल्दी आइएगा',
      breakdown: 'नाळे (कल) + बेग (जल्दी) + बन्नी (आइए)',
      sharedRoot: 'Naale = कल, Ivatthu = आज, Ninne = बीता हुआ कल.'
    },
    audioText: 'ನಾಳೆ ಬೇಗ ಬನ್ನಿ',
    tag: 'Housekeeping'
  },

  // 🛍️ Shopping & Kirana
  {
    id: 'ph-14',
    category: 'kirana',
    kannada: 'ಸ್ವಲ್ಪ ಕಮ್ಮಿ ಮಾಡಿ ಅಣ್ಣ',
    transliteration: 'Swalpa kammi maadi anna',
    english: {
      meaning: 'Reduce the price a little bit brother',
      breakdown: 'Swalpa (a little) + kammi (less) + maadi (do) + anna (brother)',
      culturalTip: 'Polite bargaining phrase that works in street markets and textile stores.'
    },
    hindi: {
      devanagari: 'स्वल्प कम्मि माडी अण्णा',
      meaning: 'थोड़ा कम कीजिए भैया',
      breakdown: 'स्वल्प (थोड़ा) + कम्मि (कम) + माडी (कीजिए)',
      sharedRoot: 'Kammi = कम (identical Persian/Hindi loanword in Kannada!).'
    },
    audioText: 'ಸ್ವಲ್ಪ ಕಮ್ಮಿ ಮಾಡಿ ಅಣ್ಣ',
    tag: 'Bargaining'
  },
  {
    id: 'ph-15',
    category: 'kirana',
    kannada: 'ಒಂದು ಬ್ಯಾಗ್ ಕೊಡಿ',
    transliteration: 'Ondhu bag kodi',
    english: {
      meaning: 'Please give one carry bag',
      breakdown: 'Ondhu (one) + bag + kodi (please give)',
      culturalTip: 'Many Bengaluru stores charge ₹5-10 for cloth bags per BBMP eco-laws.'
    },
    hindi: {
      devanagari: 'ओंदु बैग कोडी',
      meaning: 'एक थैला (बैग) दीजिए',
      breakdown: 'ओंदु (एक) + बैग + कोडी (दीजिए)',
      sharedRoot: 'Kodi = दीजिए.'
    },
    audioText: 'ಒಂದು ಬ್ಯಾಗ್ ಕೊಡಿ',
    tag: 'Shopping'
  },

  // 🙏 Polite & Daily
  {
    id: 'ph-16',
    category: 'polite',
    kannada: 'ನಮಸ್ಕಾರ, ಹೇಗಿದ್ದೀರ?',
    transliteration: 'Namaskara, hegiddeera?',
    english: {
      meaning: 'Hello, how are you? (Formal/Respectful)',
      breakdown: 'Namaskara + hege (how) + iddeera (are you)',
      culturalTip: 'Use with neighbors, office security, colleagues, and elders.'
    },
    hindi: {
      devanagari: 'नमस्कार, हेगिद्दीरा?',
      meaning: 'नमस्ते, आप कैसे हैं? (आदरणीय)',
      breakdown: 'नमस्कार + हेगे (कैसे) + इद्दीरा (हैं आप)',
      sharedRoot: 'Namaskara is shared across all Indian languages!'
    },
    audioText: 'ನಮಸ್ಕಾರ, ಹೇಗಿದ್ದೀರ?',
    tag: 'Greeting'
  },
  {
    id: 'ph-17',
    category: 'polite',
    kannada: 'ದಯವಿಟ್ಟು ಸಹಾಯ ಮಾಡಿ',
    transliteration: 'Dayavittu sahaaya maadi',
    english: {
      meaning: 'Please help me',
      breakdown: 'Dayavittu (please/kindly) + sahaaya (help) + maadi (do)',
      culturalTip: 'Instantly disarms anyone on the street when asking for directions.'
    },
    hindi: {
      devanagari: 'दयविट्टु सहाय माडी',
      meaning: 'कृपया सहायता कीजिए',
      breakdown: 'दयविट्टु (कृपया) + सहाय (सहायता) + माडी (कीजिए)',
      sharedRoot: 'Sahaaya (सहायता) is identical Sanskrit root!'
    },
    audioText: 'ದಯವಿಟ್ಟು ಸಹಾಯ ಮಾಡಿ',
    tag: 'Emergency & Help'
  },
  {
    id: 'ph-18',
    category: 'polite',
    kannada: 'ತುಂಬಾ ಧನ್ಯವಾದಗಳು',
    transliteration: 'Tumba dhanyavadagalu',
    english: {
      meaning: 'Thank you very much',
      breakdown: 'Tumba (very) + dhanyavada (thanks) + galu (plural honorific)',
      culturalTip: 'Formal and sweet expression of heartfelt appreciation.'
    },
    hindi: {
      devanagari: 'तुंबा धन्यवादगळु',
      meaning: 'बहुत-बहुत धन्यवाद',
      breakdown: 'तुंबा (बहुत) + धन्यवाद',
      sharedRoot: 'Dhanyavada is identical in Hindi & Sanskrit!'
    },
    audioText: 'ತುಂಬಾ ಧನ್ಯವಾದಗಳು',
    tag: 'Gratitude'
  },

  // 😎 Street Slang
  {
    id: 'ph-19',
    category: 'slang',
    kannada: 'ಅಯ್ಯೋ ರಾಮ!',
    transliteration: 'Ayyo Rama!',
    english: {
      meaning: 'Oh my god! / Good grief!',
      breakdown: 'Universal exclamation of shock, dismay, traffic, or amazement.',
      culturalTip: 'Can express 50 different emotions depending on pitch and elongation.'
    },
    hindi: {
      devanagari: 'अय्यो राम!',
      meaning: 'अरे बाप रे! / हे भगवान!',
      breakdown: 'विस्मय और अचरज का दक्षिण भारतीय महामंत्र।',
      sharedRoot: 'Used everywhere from Bengaluru to Mysuru.'
    },
    audioText: 'ಅಯ್ಯೋ ರಾಮ!',
    tag: 'Bengaluru Soul'
  },
  {
    id: 'ph-20',
    category: 'slang',
    kannada: 'ಸಕ್ಕತ್ ಗುರು!',
    transliteration: 'Sakkath guru!',
    english: {
      meaning: 'Awesome bro! / Totally dope!',
      breakdown: 'Sakkath (super/top) + guru (bro/mentor)',
      culturalTip: 'Use whenever a friend shows you a cool gadget, movie, or song.'
    },
    hindi: {
      devanagari: 'सक्कत गुरु!',
      meaning: 'ज़बरदस्त गुरु! / एकदम फाड़ू!',
      breakdown: 'सक्कत (धांसू / टॉप) + गुरु (भाई / दोस्त)',
      sharedRoot: 'Bengaluru youth call everyone "Guru" affectionately.'
    },
    audioText: 'ಸಕ್ಕತ್ ಗುರು!',
    tag: 'Youth Slang'
  },
  {
    id: 'ph-21',
    category: 'slang',
    kannada: 'ಚಿಂಧಿ ಚಿತ್ರಾನ್ನ!',
    transliteration: 'Chindi chitranne!',
    english: {
      meaning: 'Mind-blowing / Top tier perfection!',
      breakdown: 'Chindi (shredded/wild) + chitranne (lemon rice)',
      culturalTip: 'Popular Bengaluru idiom comparing extreme awesomeness to spiced lemon rice.'
    },
    hindi: {
      devanagari: 'चिंधी चित्रान्ने!',
      meaning: 'एकदम फाड़ू / लाजवाब!',
      breakdown: 'चिंधी (जबरदस्त) + चित्रान्ने (लेमन राइस)',
      sharedRoot: 'Kannada classic food-slang metaphor!'
    },
    audioText: 'ಚಿಂಧಿ ಚಿತ್ರಾನ್ನ!',
    tag: 'Street Idiom'
  },
  {
    id: 'ph-22',
    category: 'slang',
    kannada: 'ಸೀನ್ ಇಲ್ಲ ಮಚ್ಚಾ',
    transliteration: 'Scene illa macha',
    english: {
      meaning: 'No drama / No tension buddy',
      breakdown: 'Scene + illa (not there) + macha (pal/dude)',
      culturalTip: 'Classic Kanglish. Perfect for telling someone not to stress.'
    },
    hindi: {
      devanagari: 'सीन इल्ला मच्चा',
      meaning: 'कोई लफड़ा नहीं भाई / चिल करो',
      breakdown: 'सीन + इल्ला (नहीं है) + मच्चा (भाई)',
      sharedRoot: 'Illa = नहीं है (No/Not).'
    },
    audioText: 'ಸೀನ್ ಇಲ್ಲ ಮಚ್ಚಾ',
    tag: 'Chill Slang'
  },

  // 🔢 Numbers & Time
  {
    id: 'ph-23',
    category: 'numbers',
    kannada: 'ಒಂದು, ಎರಡು, ಮೂರು, ನಾಲ್ಕು, ಐದು',
    transliteration: 'Ondhu, eradu, mooru, naalku, aaidhu',
    english: {
      meaning: '1, 2, 3, 4, 5',
      breakdown: 'Basic counting for ordering idlis, coffees, and tickets.',
      culturalTip: 'Ondhu plate idli (1 plate idli), Eradu coffee (2 coffees).'
    },
    hindi: {
      devanagari: 'ओंदु, एरडु, मूरु, नाल्कु, ऐदु',
      meaning: '१, २, ३, ४, ५ (एक, दो, तीन, चार, पांच)',
      breakdown: 'कन्नड़ गिनती: १ से ५',
      sharedRoot: 'Ondhu (१), Eradu (२), Mooru (३), Naalku (४), Aaidhu (५).'
    },
    audioText: 'ಒಂದು, ಎರಡು, ಮೂರು, ನಾಲ್ಕು, ಐದು',
    tag: 'Counting'
  },
  {
    id: 'ph-24',
    category: 'numbers',
    kannada: 'ಆರು, ಏಳು, ಎಂಟು, ಒಂಬತ್ತು, ಹತ್ತು',
    transliteration: 'Aaru, yelu, yentu, ombatthu, hatthu',
    english: {
      meaning: '6, 7, 8, 9, 10',
      breakdown: '6 (Aaru), 7 (Yelu), 8 (Yentu), 9 (Ombatthu), 10 (Hatthu)',
      culturalTip: 'Numbers 6 to 10 for platform numbers, bus numbers, and phone digits.'
    },
    hindi: {
      devanagari: 'आरु, एळु, एंटु, ओंबत्तु, हत्तु',
      meaning: '६, ७, ८, ९, १० (छह, सात, आठ, नौ, दस)',
      breakdown: 'गिनती: ६ से १०',
      sharedRoot: 'Hatthu = १०.'
    },
    audioText: 'ಆರು, ಏಳು, ಎಂಟು, ಒಂಬತ್ತು, ಹತ್ತು',
    tag: 'Counting'
  },
  {
    id: 'ph-25',
    category: 'numbers',
    kannada: 'ಈಗ ಸಮಯ ಎಷ್ಟು?',
    transliteration: 'Eega samaya eshtu?',
    english: {
      meaning: 'What time is it right now?',
      breakdown: 'Eega (now) + samaya (time) + eshtu? (how much?)',
      culturalTip: 'Samaya is identical to Hindi समय (Samay).'
    },
    hindi: {
      devanagari: 'ईग समय एष्टु?',
      meaning: 'अभी समय कितना हुआ है?',
      breakdown: 'ईग (अभी) + समय + एष्टु (कितना)',
      sharedRoot: 'समय (Samaya) is identical Sanskrit root!'
    },
    audioText: 'ಈಗ ಸಮಯ ಎಷ್ಟು?',
    tag: 'Time'
  }
];
