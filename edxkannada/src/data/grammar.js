/**
 * Comprehensive Spoken & Written Kannada Grammar Rules & Charts
 * Covers:
 * - Pronouns & Case Declensions (Vibhakti)
 * - Tense Conjugation Matrix for Top 15 Essential Verbs
 * - Modal Auxiliaries (Beku/Beda, Gothu/Gothilla, Bahudu/Baaradu)
 * - Question Words with Examples
 */

export const PRONOUNS_DECLENSION = [
  {
    pronounKn: 'ನಾನು',
    pronoun: 'Naanu',
    english: 'I',
    hindi: 'मैं',
    possessive: 'ನನ್ನ (Nanna - My / मेरा)',
    dative: 'ನನಗೆ (Nanage / Nange - To me / मुझे)',
    accusative: 'ನನ್ನನ್ನು (Nannannu - Me / मुझको)',
    ablative: 'ನನ್ನಿಂದ (Nanninda - By/From me / मुझसे)',
    exampleKn: 'ನಾನು ಬೆಂಗಳೂರಿನಲ್ಲಿ ಇದ್ದೀನಿ. (Naanu Bengalurinalli iddeeni.)',
    exampleEn: 'I am in Bengaluru.',
    exampleHi: 'मैं बेंगलुरु में हूँ।'
  },
  {
    pronounKn: 'ನಾವು',
    pronoun: 'Naavu',
    english: 'We',
    hindi: 'हम',
    possessive: 'ನಮ್ಮ (Namma - Our / हमारा)',
    dative: 'ನಮಗೆ (Namage - To us / हमें)',
    accusative: 'ನಮ್ಮನ್ನು (Nammannu - Us / हमको)',
    ablative: 'ನಮ್ಮಿಂದ (Namminda - By us / हमसे)',
    exampleKn: 'ನಮ್ಮ ಬೆಂಗಳೂರು ತುಂಬಾ ಸುಂದರ. (Namma Bengaluru tumba sundara.)',
    exampleEn: 'Our Bengaluru is very beautiful.',
    exampleHi: 'हमारा बेंगलुरु बहुत सुंदर है।'
  },
  {
    pronounKn: 'ನೀನು',
    pronoun: 'Neenu',
    english: 'You (Informal/Younger)',
    hindi: 'तू / तुम (अनौपचारिक)',
    possessive: 'ನಿನ್ನ (Ninna - Your / तेरा)',
    dative: 'ನಿನಗೆ (Ninage / Ninge - To you / तुझे)',
    accusative: 'ನಿನ್ನನ್ನು (Ninnannu - You / तुझको)',
    ablative: 'ನಿನ್ನಿಂದ (Ninninda - By you / तुझसे)',
    exampleKn: 'ನಿನ್ನ ಹೆಸರು ಏನು? (Ninna hesaru yenu?)',
    exampleEn: 'What is your name? (Informal)',
    exampleHi: 'तेरा नाम क्या है?'
  },
  {
    pronounKn: 'ನೀವು',
    pronoun: 'Neevu',
    english: 'You (Respectful / Plural)',
    hindi: 'आप (आदरणीय)',
    possessive: 'ನಿಮ್ಮ (Nimma - Your / आपका)',
    dative: 'ನಿಮಗೆ (Nimage - To you / आपको)',
    accusative: 'ನಿಮ್ಮನ್ನು (Nimmannu - You / आपको)',
    ablative: 'ನಿಮ್ಮಿಂದ (Nimminda - By you / आपसे)',
    exampleKn: 'ನಿಮ್ಮ ಊರು ಯಾವುದು? (Nimma ooru yaavudhu?)',
    exampleEn: 'Which is your hometown? (Respectful)',
    exampleHi: 'आपका गृह नगर कौन सा है?'
  },
  {
    pronounKn: 'ಅವನು / ಇವನು',
    pronoun: 'Avanu / Ivanu',
    english: 'He (Avanu = That guy / Ivanu = This guy)',
    hindi: 'वह / यह (पुल्लिंग - अनौपचारिक)',
    possessive: 'ಅವನ (Avana - His / उसका)',
    dative: 'ಅವನಿಗೆ (Avanige - To him / उसको)',
    accusative: 'ಅವನನ್ನು (Avanannu - Him)',
    ablative: 'ಅವನಿಂದ (Avaninda - From him)',
    exampleKn: 'ಅವನು ನನ್ನ ಸ್ನೇಹಿತ. (Avanu nanna snehitha.)',
    exampleEn: 'He is my friend.',
    exampleHi: 'वह मेरा मित्र है।'
  },
  {
    pronounKn: 'ಅವಳು / ಇವಳು',
    pronoun: 'Avalu / Ivalu',
    english: 'She (Avalu = That girl / Ivalu = This girl)',
    hindi: 'वह / यह (स्त्रीलिंग - अनौपचारिक)',
    possessive: 'ಅವಳ (Avala - Her / उसका)',
    dative: 'ಅವಳಿಗೆ (Avalige - To her / उसको)',
    accusative: 'ಅವಳನ್ನು (Avalannu - Her)',
    ablative: 'ಅವಳಿಂದ (Avalinda - From her)',
    exampleKn: 'ಅವಳು ಆಫೀಸ್‌ನಲ್ಲಿದ್ದಾಳೆ. (Avalu office-nalliddaale.)',
    exampleEn: 'She is in the office.',
    exampleHi: 'वह ऑफिस में है।'
  },
  {
    pronounKn: 'ಅವರು / ಇವರು',
    pronoun: 'Avaru / Ivaru',
    english: 'They / He/She (Respectful)',
    hindi: 'वे / वे सज्जन (आदरणीय)',
    possessive: 'ಅವರ (Avara - Their / उनका)',
    dative: 'ಅವರಿಗೆ (Avarige - To them / उनको)',
    accusative: 'ಅವರನ್ನು (Avarannu - Them)',
    ablative: 'ಅವರಿಂದ (Avarinda - From them)',
    exampleKn: 'ಅವರು ನಮ್ಮ ಮ್ಯಾನೇಜರ್. (Avaru namma manager.)',
    exampleEn: 'He/She is our manager (Respectful).',
    exampleHi: 'वे हमारे मैनेजर हैं।'
  },
  {
    pronounKn: 'ಇದು / ಅದು',
    pronoun: 'Idu / Adu',
    english: 'This (Idu) / That (Adu)',
    hindi: 'यह (ಇದು) / वह (ಅದು)',
    possessive: 'ಇದರ / ಅದರ (Idhara / Adhara - Its / इसका / उसका)',
    dative: 'ಇದಕ್ಕೆ / ಅದಕ್ಕೆ (Idhakke / Adhakke - To this / To that)',
    accusative: 'ಇದನ್ನು / ಅದನ್ನು (Idhannu / Adhannu - This / That)',
    ablative: 'ಇದರಿಂದ / ಅದರಿಂದ (Idharinda / Adharinda - Because of this)',
    exampleKn: 'ಇದರ ಬೆಲೆ ಎಷ್ಟು? (Idhara bele eshtu?)',
    exampleEn: 'What is the price of this?',
    exampleHi: 'इसकी कीमत कितनी है?'
  }
];

export const VERB_CONJUGATIONS = [
  {
    verbKn: 'ಮಾಡು',
    root: 'Maadu',
    meaning: 'To do (करना)',
    past: 'ಮಾಡಿದೆ (Maadide - I did)',
    presentCont: 'ಮಾಡ್ತಿದ್ದೀನಿ (Maadthiddeeni - I am doing)',
    futureHabitual: 'ಮಾಡ್ತೀನಿ (Maadtheeni - I will do)',
    imperativePolite: 'ಮಾಡಿ (Maadi - Please do)',
    negative: 'ಮಾಡಲ್ಲ (Maadalla - Won’t do)',
  },
  {
    verbKn: 'ಹೋಗು',
    root: 'Hogu',
    meaning: 'To go (जाना)',
    past: 'ಹೋದೆ (Hode - I went)',
    presentCont: 'ಹೋಗ್ತಿದ್ದೀನಿ (Hogthiddeeni - I am going)',
    futureHabitual: 'ಹೋಗ್ತೀನಿ (Hogtheeni - I will go)',
    imperativePolite: 'ಹೋಗಿ (Hogi - Please go)',
    negative: 'ಹೋಗಲ್ಲ (Hogalla - Won’t go)',
  },
  {
    verbKn: 'ಬಾ',
    root: 'Baa',
    meaning: 'To come (आना)',
    past: 'ಬಂದೆ (Bande - I came)',
    presentCont: 'ಬರ್ತಿದ್ದೀನಿ (Barthiddeeni - I am coming)',
    futureHabitual: 'ಬರ್ತೀನಿ (Bartheeni - I will come)',
    imperativePolite: 'ಬನ್ನಿ (Banni - Please come)',
    negative: 'ಬರಲ್ಲ (Baralla - Won’t come)',
  },
  {
    verbKn: 'ತಿನ್ನು',
    root: 'Thinnu',
    meaning: 'To eat (खाना)',
    past: 'ತಿಂದೆ (Thinde - I ate)',
    presentCont: 'ತಿನ್ತಿದ್ದೀನಿ (Thinthiddeeni - I am eating)',
    futureHabitual: 'ತಿನ್ತೀನಿ (Thintheeni - I will eat)',
    imperativePolite: 'ತಿನ್ನಿ (Thinni - Please eat)',
    negative: 'ತಿನ್ನಲ್ಲ (Thinnalla - Won’t eat)',
  },
  {
    verbKn: 'ಕುಡಿ',
    root: 'Kudi',
    meaning: 'To drink (पीना)',
    past: 'ಕುಡಿದೆ (Kudide - I drank)',
    presentCont: 'ಕುಡಿತಿದ್ದೀನಿ (Kudithiddeeni - I am drinking)',
    futureHabitual: 'ಕುಡಿತೀನಿ (Kuditheeni - I will drink)',
    imperativePolite: 'ಕುಡಿಯಿರಿ (Kudiyiri - Please drink)',
    negative: 'ಕುಡಿಯಲ್ಲ (Kudiyalla - Won’t drink)',
  },
  {
    verbKn: 'ನೋಡು',
    root: 'Nodu',
    meaning: 'To see / watch (देखना)',
    past: 'ನೋಡಿದೆ (Nodide - I saw)',
    presentCont: 'ನೋಡ್ತಿದ್ದೀನಿ (Nodthiddeeni - I am watching)',
    futureHabitual: 'ನೋಡ್ತೀನಿ (Nodtheeni - I will watch)',
    imperativePolite: 'ನೋಡಿ (Nodi - Please look)',
    negative: 'ನೋಡಲ್ಲ (Nodalla - Won’t watch)',
  },
  {
    verbKn: 'ಕೊಡು',
    root: 'Kodu',
    meaning: 'To give (देना)',
    past: 'ಕೊಟ್ಟೆ (Kotte - I gave)',
    presentCont: 'ಕೊಡ್ತಿದ್ದೀನಿ (Kodthiddeeni - I am giving)',
    futureHabitual: 'ಕೊಡ್ತೀನಿ (Kodtheeni - I will give)',
    imperativePolite: 'ಕೊಡಿ (Kodi - Please give)',
    negative: 'ಕೊಡಲ್ಲ (Kodalla - Won’t give)',
  },
  {
    verbKn: 'ತಗೋ',
    root: 'Thago / Thagol',
    meaning: 'To take (लेना)',
    past: 'ತಗೊಂಡೆ (Thagondhe - I took)',
    presentCont: 'ತಗೊಳ್ತಿದ್ದೀನಿ (Thagolthiddeeni - I am taking)',
    futureHabitual: 'ತಗೊಳ್ತೀನಿ (Thagoltheeni - I will take)',
    imperativePolite: 'ತಗೊಳ್ಳಿ (Thagolli - Please take)',
    negative: 'ತಗೊಳಲ್ಲ (Thagolalla - Won’t take)',
  },
  {
    verbKn: 'ಹೇಳು',
    root: 'Helu',
    meaning: 'To say / tell (बोलना / कहना)',
    past: 'ಹೇಳಿದೆ (Helide - I said)',
    presentCont: 'ಹೇಳ್ತಿದ್ದೀನಿ (Helthiddeeni - I am telling)',
    futureHabitual: 'ಹೇಳ್ತೀನಿ (Heltheeni - I will tell)',
    imperativePolite: 'ಹೇಳಿ (Heli - Please tell)',
    negative: 'ಹೇಳಲ್ಲ (Helalla - Won’t say)',
  },
  {
    verbKn: 'ಕೇಳು',
    root: 'Kelu',
    meaning: 'To ask / listen (पूछना / सुनना)',
    past: 'ಕೇಳಿದೆ (Kelide - I asked/heard)',
    presentCont: 'ಕೇಳ್ತಿದ್ದೀನಿ (Kelthiddeeni - I am asking)',
    futureHabitual: 'ಕೇಳ್ತೀನಿ (Keltheeni - I will ask)',
    imperativePolite: 'ಕೇಳಿ (Keli - Please ask)',
    negative: 'ಕೇಳಲ್ಲ (Kelalla - Won’t ask)',
  }
];

export const QUESTION_WORDS = [
  {
    wordKn: 'ಯಾರು?',
    word: 'Yaaru?',
    meaningEn: 'Who?',
    meaningHi: 'कौन?',
    exampleKn: 'ಅಲ್ಲಿ ಯಾರು ಇದ್ದಾರೆ? (Alli yaaru iddaare?)',
    exampleEn: 'Who is there?',
    exampleHi: 'वहाँ कौन है?'
  },
  {
    wordKn: 'ಏನು?',
    word: 'Yenu?',
    meaningEn: 'What?',
    meaningHi: 'क्या?',
    exampleKn: 'ನಿಮ್ಮ ಹೆಸರು ಏನು? (Nimma hesaru yenu?)',
    exampleEn: 'What is your name?',
    exampleHi: 'आपका नाम क्या है?'
  },
  {
    wordKn: 'ಎಲ್ಲಿ?',
    word: 'Yelli?',
    meaningEn: 'Where?',
    meaningHi: 'कहाँ?',
    exampleKn: 'ಮೆಟ್ರೋ ಸ್ಟೇಷನ್ ಎಲ್ಲಿದೆ? (Metro station yellide?)',
    exampleEn: 'Where is the metro station?',
    exampleHi: 'मेट्रो स्टेशन कहाँ है?'
  },
  {
    wordKn: 'ಯಾಕೆ?',
    word: 'Yaake?',
    meaningEn: 'Why?',
    meaningHi: 'क्यों?',
    exampleKn: 'ಯಾಕೆ ಲೇಟ್ ಆಯ್ತು? (Yaake late aaythu?)',
    exampleEn: 'Why are you late?',
    exampleHi: 'देरी क्यों हुई?'
  },
  {
    wordKn: 'ಯಾವಾಗ?',
    word: 'Yaavaga?',
    meaningEn: 'When?',
    meaningHi: 'कब?',
    exampleKn: 'ಬಸ್ಸು ಯಾವಾಗ ಬರುತ್ತೆ? (Bassu yaavaga barutthe?)',
    exampleEn: 'When will the bus come?',
    exampleHi: 'बस कब आएगी?'
  },
  {
    wordKn: 'ಹೇಗೆ?',
    word: 'Hege?',
    meaningEn: 'How?',
    meaningHi: 'कैसे?',
    exampleKn: 'ನೀವು ಹೇಗಿದ್ದೀರ? (Neevu hegiddeera?)',
    exampleEn: 'How are you?',
    exampleHi: 'आप कैसे हैं?'
  },
  {
    wordKn: 'ಎಷ್ಟು?',
    word: 'Eshtu?',
    meaningEn: 'How much / How many?',
    meaningHi: 'कितना / कितने?',
    exampleKn: 'ಇದರ ಬೆಲೆ ಎಷ್ಟು? (Idhara bele eshtu?)',
    exampleEn: 'How much does this cost?',
    exampleHi: 'इसकी कीमत कितनी है?'
  },
  {
    wordKn: 'ಯಾವುದು?',
    word: 'Yaavudhu?',
    meaningEn: 'Which one?',
    meaningHi: 'कौन सा?',
    exampleKn: 'ನಿಮ್ಮ ಊರು ಯಾವುದು? (Nimma ooru yaavudhu?)',
    exampleEn: 'Which is your native place?',
    exampleHi: 'आपका गृह नगर कौन सा है?'
  }
];

export const ESSENTIAL_MODALS = [
  {
    pair: 'ಬೇಕು (Beku) vs ಬೇಡ (Beda)',
    meaningEn: 'Want / Need (Beku) vs Don’t want / Don’t need (Beda)',
    meaningHi: 'चाहिए (Beku) बनाम नहीं चाहिए (Beda)',
    exampleKn: 'ಕಾಫಿ ಬೇಕು, ಟೀ ಬೇಡ. (Coffee beku, tea beda.)',
    exampleEn: 'I want coffee, don’t want tea.',
    exampleHi: 'कॉफ़ी चाहिए, चाय नहीं चाहिए।'
  },
  {
    pair: 'ಗೊತ್ತು (Gothu) vs ಗೊತ್ತಿಲ್ಲ (Gothilla)',
    meaningEn: 'Know (Gothu) vs Don’t know (Gothilla)',
    meaningHi: 'मालूम है (Gothu) बनाम नहीं मालूम (Gothilla)',
    exampleKn: 'ನನಗೆ ಕನ್ನಡ ಗೊತ್ತು! (Nanage Kannada gothu!)',
    exampleEn: 'I know Kannada!',
    exampleHi: 'मुझे कन्नड़ आती है!'
  },
  {
    pair: 'ಇದೆ (Ide) vs ಇಲ್ಲ (Illa)',
    meaningEn: 'There is / Have (Ide) vs There isn’t / Don’t have (Illa)',
    meaningHi: 'है (Ide) बनाम नहीं है (Illa)',
    exampleKn: 'ಮನೆಯಲ್ಲಿ ನೀರು ಇದೆ. (Maneyalli neeru ide.)',
    exampleEn: 'There is water in the house.',
    exampleHi: 'घर में पानी है।'
  },
  {
    pair: 'ಆಗುತ್ತೆ (Aaguthe) vs ಆಗಲ್ಲ (Aagolla)',
    meaningEn: 'Will happen / Possible vs Won’t happen / Impossible',
    meaningHi: 'होगा / संभव है बनाम नहीं होगा / असंभव है',
    exampleKn: 'ನಾಳೆ ಆಗುತ್ತೆ ಸರ್. (Naale aaguthe sir.)',
    exampleEn: 'It will be done tomorrow sir.',
    exampleHi: 'कल हो जाएगा सर।'
  }
];
