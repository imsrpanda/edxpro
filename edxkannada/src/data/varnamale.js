/**
 * Complete Kannada Varnamale (Alphabet & Script)
 * Covers:
 * - 14 Swaragalu (Vowels) + 2 Yogavaahakas
 * - 34 Vyanjanagalu (Consonants across 5 phonetic vargas + avargiya)
 * - Kagunitha (Gunithakshara vowel matras)
 * - Crucial pronunciation tips (e.g. short 'e' vs long 'ee', retroflex 'La' ಳ vs 'la' ಲ)
 */

export const KANNADA_VOWELS = [
  {
    letter: 'ಅ',
    transliteration: 'a',
    hindiEquiv: 'अ',
    sound: 'Short "u" as in cup / bus',
    soundHi: 'छोटा "अ" जैसे अब, कप',
    exampleKn: 'ಅಮ್ಮ (Amma)',
    exampleEn: 'Mother',
    exampleHi: 'अम्मा / माँ'
  },
  {
    letter: 'ಆ',
    transliteration: 'aa',
    hindiEquiv: 'आ',
    sound: 'Long "aa" as in father / car',
    soundHi: 'दीर्घ "आ" जैसे आम, आग',
    exampleKn: 'ಆನೆ (Aane)',
    exampleEn: 'Elephant',
    exampleHi: 'हाथी'
  },
  {
    letter: 'ಇ',
    transliteration: 'i',
    hindiEquiv: 'इ',
    sound: 'Short "i" as in sit / pin',
    soundHi: 'ह्रस्व "इ" जैसे इमली, इस',
    exampleKn: 'ಇಲ್ಲಿ (Illi)',
    exampleEn: 'Here',
    exampleHi: 'यहाँ'
  },
  {
    letter: 'ಈ',
    transliteration: 'ee',
    hindiEquiv: 'ई',
    sound: 'Long "ee" as in see / meet',
    soundHi: 'दीर्घ "ई" जैसे ईख, ईश्वर',
    exampleKn: 'ಈಗ (Eega)',
    exampleEn: 'Now / Right now',
    exampleHi: 'अभी'
  },
  {
    letter: 'ಉ',
    transliteration: 'u',
    hindiEquiv: 'उ',
    sound: 'Short "u" as in put / book',
    soundHi: 'ह्रस्व "उ" जैसे उस, उठ',
    exampleKn: 'ಉಪ್ಪು (Uppu)',
    exampleEn: 'Salt',
    exampleHi: 'नमक'
  },
  {
    letter: 'ಊ',
    transliteration: 'oo',
    hindiEquiv: 'ऊ',
    sound: 'Long "oo" as in moon / food',
    soundHi: 'दीर्घ "ऊ" जैसे ऊपर, ऊन',
    exampleKn: 'ಊಟ (Oota)',
    exampleEn: 'Meal / Food',
    exampleHi: 'खाना / भोजन'
  },
  {
    letter: 'ಋ',
    transliteration: 'ru',
    hindiEquiv: 'ऋ',
    sound: 'Vocalic "ru" as in rishi',
    soundHi: 'ऋषि वाला "ऋ"',
    exampleKn: 'ಋತು (Ruthu)',
    exampleEn: 'Season',
    exampleHi: 'मौसम / ऋतु'
  },
  {
    letter: 'ಎ',
    transliteration: 'e',
    hindiEquiv: 'ऎ (ह्रस्व ए)',
    sound: 'Short "e" as in red / bed (Distinct to South Indian languages!)',
    soundHi: 'छोटा "ए" जैसे red, pet (हिंदी में नहीं होता)',
    exampleKn: 'ಎಲ್ಲಿ (Yelli)',
    exampleEn: 'Where',
    exampleHi: 'कहाँ'
  },
  {
    letter: 'ಏ',
    transliteration: 'ae / ee',
    hindiEquiv: 'ए (दीर्घ ए)',
    sound: 'Long "ae" as in play / stay',
    soundHi: 'लंबा "ए" जैसे एक, सेब',
    exampleKn: 'ಏನು (Yenu)',
    exampleEn: 'What',
    exampleHi: 'क्या'
  },
  {
    letter: 'ಐ',
    transliteration: 'ai',
    hindiEquiv: 'ऐ',
    sound: 'Diphthong "ai" as in sky / fly',
    soundHi: '"ऐ" जैसे ऐनक, पैसा',
    exampleKn: 'ಐದು (Aaidhu)',
    exampleEn: 'Five (5)',
    exampleHi: 'पाँच (५)'
  },
  {
    letter: 'ಒ',
    transliteration: 'o',
    hindiEquiv: 'ऒ (ह्रस्व ओ)',
    sound: 'Short "o" as in hot / pot (Distinct to South Indian languages!)',
    soundHi: 'छोटा "ओ" जैसे hot (हिंदी में नहीं होता)',
    exampleKn: 'ಒಂದು (Ondhu)',
    exampleEn: 'One (1)',
    exampleHi: 'एक (१)'
  },
  {
    letter: 'ಓ',
    transliteration: 'oa',
    hindiEquiv: 'ओ (दीर्घ ओ)',
    sound: 'Long "oa" as in boat / home',
    soundHi: 'लंबा "ओ" जैसे ओस, मोर',
    exampleKn: 'ಓದು (Odu)',
    exampleEn: 'Read / Study',
    exampleHi: 'पढ़ना'
  },
  {
    letter: 'ಔ',
    transliteration: 'au',
    hindiEquiv: 'औ',
    sound: 'Diphthong "au" as in cow / now',
    soundHi: '"औ" जैसे औरत, पौधा',
    exampleKn: 'ಔಷಧ (Aushadha)',
    exampleEn: 'Medicine',
    exampleHi: 'दवा / औषधि'
  },
  {
    letter: 'ಅಂ',
    transliteration: 'am',
    hindiEquiv: 'अं',
    sound: 'Anusvaara nasal sound (m/n)',
    soundHi: 'अनुस्वार बिंदी "अं"',
    exampleKn: 'ಅಂಗಡಿ (Angadi)',
    exampleEn: 'Shop / Store',
    exampleHi: 'दुकान'
  },
  {
    letter: 'ಅಃ',
    transliteration: 'aha',
    hindiEquiv: 'अः',
    sound: 'Visarga breath sound',
    soundHi: 'विसर्ग "अः"',
    exampleKn: 'ದುಃಖ (Dukha)',
    exampleEn: 'Sorrow / Grief',
    exampleHi: 'दुःख'
  }
];

export const KANNADA_CONSONANTS = [
  // Ka-varga (Velar / कंठ्य)
  { letter: 'ಕ', transliteration: 'ka', hindi: 'क', varga: 'Ka-varga (Guttural)', exampleKn: 'ಕಾಗೆ (Kaage = Crow)' },
  { letter: 'ಖ', transliteration: 'kha', hindi: 'ख', varga: 'Ka-varga (Guttural)', exampleKn: 'ಖಾರ (Khaara = Spicy)' },
  { letter: 'ಗ', transliteration: 'ga', hindi: 'ग', varga: 'Ka-varga (Guttural)', exampleKn: 'ಗೊತ್ತು (Gothu = Known)' },
  { letter: 'ಘ', transliteration: 'gha', hindi: 'घ', varga: 'Ka-varga (Guttural)', exampleKn: 'ಘಂಟೆ (Ghante = Hour/Bell)' },
  { letter: 'ಙ', transliteration: 'nga', hindi: 'ङ', varga: 'Ka-varga (Guttural)', exampleKn: 'ವಾಙ್ಮಯ (Vangmaya)' },

  // Cha-varga (Palatal / तालव्य)
  { letter: 'ಚ', transliteration: 'cha', hindi: 'च', varga: 'Cha-varga (Palatal)', exampleKn: 'ಚೆನ್ನಾಗಿದೆ (Chennagide = Good)' },
  { letter: 'ಛ', transliteration: 'chha', hindi: 'छ', varga: 'Cha-varga (Palatal)', exampleKn: 'ಛತ್ರಿ (Chhatri = Umbrella)' },
  { letter: 'ಜ', transliteration: 'ja', hindi: 'ज', varga: 'Cha-varga (Palatal)', exampleKn: 'ಜಾಸ್ತಿ (Jaasthi = More)' },
  { letter: 'ಝ', transliteration: 'jha', hindi: 'झ', varga: 'Cha-varga (Palatal)', exampleKn: 'ಝರಿ (Jhari = Waterfall)' },
  { letter: 'ಞ', transliteration: 'nya', hindi: 'ञ', varga: 'Cha-varga (Palatal)', exampleKn: 'ಜ್ಞಾನ (Gnaana = Knowledge)' },

  // Ta-varga (Retroflex / मूर्धन्य - Tongue curled back!)
  { letter: 'ಟ', transliteration: 'Ta', hindi: 'ट', varga: 'Ta-varga (Retroflex)', exampleKn: 'ಟೊಮ್ಯಾಟೊ (Tomato)' },
  { letter: 'ಠ', transliteration: 'Tha', hindi: 'ठ', varga: 'Ta-varga (Retroflex)', exampleKn: 'ಪಾಠ (Paatha = Lesson)' },
  { letter: 'ಡ', transliteration: 'Da', hindi: 'ड', varga: 'Ta-varga (Retroflex)', exampleKn: 'ಡಬ್ಬ (Dabba = Box)' },
  { letter: 'ಢ', transliteration: 'Dha', hindi: 'ढ', varga: 'Ta-varga (Retroflex)', exampleKn: 'ಢವಳ (Dhavala = White)' },
  { letter: 'ಣ', transliteration: 'Na', hindi: 'ण', varga: 'Ta-varga (Retroflex)', exampleKn: 'ಹಣ (Hana = Money)' },

  // Tha-varga (Dental / दंत्य - Tongue touching front teeth)
  { letter: 'ತ', transliteration: 'ta', hindi: 'त', varga: 'Tha-varga (Dental)', exampleKn: 'ತಾಯಿ (Thaayi = Mother)' },
  { letter: 'ಥ', transliteration: 'tha', hindi: 'थ', varga: 'Tha-varga (Dental)', exampleKn: 'ಕಥೆ (Kathe = Story)' },
  { letter: 'ದ', transliteration: 'da', hindi: 'द', varga: 'Tha-varga (Dental)', exampleKn: 'ದೋಸೆ (Dose = Dosa)' },
  { letter: 'ಧ', transliteration: 'dha', hindi: 'ध', varga: 'Tha-varga (Dental)', exampleKn: 'ಧನ್ಯವಾದ (Dhanyavada = Thanks)' },
  { letter: 'ನ', transliteration: 'na', hindi: 'न', varga: 'Tha-varga (Dental)', exampleKn: 'ನಮಸ್ಕಾರ (Namaskara = Hello)' },

  // Pa-varga (Labial / ओष्ठ्य - Lips touching)
  { letter: 'ಪ', transliteration: 'pa', hindi: 'प', varga: 'Pa-varga (Labial)', exampleKn: 'ಪುಸ್ತಕ (Pusthaka = Book)' },
  { letter: 'ಫ', transliteration: 'pha', hindi: 'फ', varga: 'Pa-varga (Labial)', exampleKn: 'ಫಲಿತಾಂಶ (Phalithaamsha = Result)' },
  { letter: 'ಬ', transliteration: 'ba', hindi: 'ब', varga: 'Pa-varga (Labial)', exampleKn: 'ಬನ್ನಿ (Banni = Come)' },
  { letter: 'ಭ', transliteration: 'bha', hindi: 'भ', varga: 'Pa-varga (Labial)', exampleKn: 'ಭಾರತ (Bhaaratha = India)' },
  { letter: 'ಮ', transliteration: 'ma', hindi: 'म', varga: 'Pa-varga (Labial)', exampleKn: 'ಮನೆ (Mane = House)' },

  // Avargiya (Miscellaneous / अवर्गीय)
  { letter: 'ಯ', transliteration: 'ya', hindi: 'य', varga: 'Avargiya', exampleKn: 'ಯಾರು (Yaaru = Who)' },
  { letter: 'ರ', transliteration: 'ra', hindi: 'र', varga: 'Avargiya', exampleKn: 'ರಸ್ತೆ (Raste = Road)' },
  { letter: 'ಲ', transliteration: 'la', hindi: 'ल', varga: 'Avargiya', exampleKn: 'ಲಡ್ಡು (Laddu)' },
  { letter: 'ವ', transliteration: 'va', hindi: 'व', varga: 'Avargiya', exampleKn: 'ವಾರ (Vaara = Week)' },
  { letter: 'ಶ', transliteration: 'sha', hindi: 'श', varga: 'Avargiya', exampleKn: 'ಶಾಂತಿ (Shaanti = Peace)' },
  { letter: 'ಷ', transliteration: 'Sha', hindi: 'ष', varga: 'Avargiya', exampleKn: 'ವಿಷಯ (Vishaya = Subject)' },
  { letter: 'ಸ', transliteration: 'sa', hindi: 'स', varga: 'Avargiya', exampleKn: 'ಸಮಯ (Samaya = Time)' },
  { letter: 'ಹ', transliteration: 'ha', hindi: 'ह', varga: 'Avargiya', exampleKn: 'ಹೋಗಿ (Hogi = Go)' },
  { 
    letter: 'ಳ', 
    transliteration: 'La / Lha', 
    hindi: 'ळ (मराठी/वैदिक ळ)', 
    varga: 'Special Dravidian Retroflex', 
    exampleKn: 'ಬೆಂಗಳೂರು (Bengaluru), ಮಕ್ಕಳು (Makkalu = Children)',
    note: 'The legendary Kannada retroflex liquid! Curl your tongue back against the hard palate.'
  }
];

/**
 * Kagunitha (Gunithakshara vowel matras on base consonant 'ಕ')
 */
export const KAGUNITHA_SAMPLE = [
  { sign: 'ಕ', vowel: 'ಅ', translit: 'ka', name: 'Talakattu (ತ್+ಅ)' },
  { sign: 'ಕಾ', vowel: 'ಆ', translit: 'kaa', name: 'Dheerghe (ಾ)' },
  { sign: 'ಕಿ', vowel: 'ಇ', translit: 'ki', name: 'Gudisu (ಿ)' },
  { sign: 'ಕೀ', vowel: 'ಈ', translit: 'kee', name: 'Gudisu Dheerghe (ೀ)' },
  { sign: 'ಕು', vowel: 'ಉ', translit: 'ku', name: 'Kombu (ು)' },
  { sign: 'ಕೂ', vowel: 'ಊ', translit: 'koo', name: 'Kombu Dheerghe (ೂ)' },
  { sign: 'ಕೃ', vowel: 'ಋ', translit: 'kru', name: 'Vattrasuli (ೃ)' },
  { sign: 'ಕೆ', vowel: 'ಎ', translit: 'ke', name: 'Ettva (ೆ - short e)' },
  { sign: 'ಕೇ', vowel: 'ಏ', translit: 'kae', name: 'Ettva Dheerghe (ೇ - long ee)' },
  { sign: 'ಕೈ', vowel: 'ಐ', translit: 'kai', name: 'Aittva (ೈ)' },
  { sign: 'ಕೊ', vowel: 'ಒ', translit: 'ko', name: 'Ottva (ೊ - short o)' },
  { sign: 'ಕೋ', vowel: 'ಓ', translit: 'koa', name: 'Ottva Dheerghe (ೋ - long oo)' },
  { sign: 'ಕೌ', vowel: 'ಔ', translit: 'kau', name: 'Auttva (ೌ)' },
  { sign: 'ಕಂ', vowel: 'ಅಂ', translit: 'kam', name: 'Anusvaara (ಂ)' },
  { sign: 'ಕಃ', vowel: 'ಅಃ', translit: 'kaha', name: 'Visarga (ಃ)' },
];
