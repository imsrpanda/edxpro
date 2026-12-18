/**
 * EdxKannada Comprehensive 5-Tier, 15-Episode Bengaluru Curriculum
 * Every tier contains 3 rich, interactive episodes with funny characters,
 * dynamic mechanics, and dual English/Hindi bridge explanations.
 */

export const CURRICULUM_TIERS = [
  // ==========================================
  // TIER 1: SURVIVAL MODE (BEGINNER)
  // ==========================================
  {
    id: 'tier-1',
    tierNumber: 1,
    title: 'Survival Mode (Beginner)',
    titleKn: 'ಬದುಕುಳಿಯುವ ಹಂತ',
    titleHi: 'सरवाइवल मोड (शुरुआती)',
    subtitle: 'Survive your first week in Bengaluru: Autos, veggies & Dunzo deliveries',
    badge: 'Silk Board Novice',
    color: 'from-amber-500 to-yellow-600',
    borderColor: 'border-amber-500',
    icon: '🛺',
    episodes: [
      {
        id: 'ep-1',
        title: 'The Silk Board Auto Boss',
        titleKn: 'ಸಿಲ್ಕ್ ಬೋರ್ಡ್ ಆಟೋ ಬಾಸ್',
        titleHi: 'सिल्क बोर्ड ऑटो बॉस',
        character: {
          name: 'Ramesh Anna',
          nameKn: 'ರಮೇಶ್ ಅಣ್ಣ',
          role: 'King of 5th Main & Veteran Auto Pilot',
          avatar: '🛺',
          mood: 'grumpy',
          catchphrase: 'One-and-half saar, traffic ide!',
        },
        mechanicType: 'auto-meter',
        mechanicTitle: 'Auto Fare Meter',
        initialMeter: 300,
        targetMeter: 60,
        description: 'You are stranded at Silk Board junction. Negotiate with Ramesh Anna using polite Bengaluru Kannada to bring the fare from ₹300 down to the honest meter rate (₹60)!',
        descriptionHi: 'सिल्क बोर्ड जंक्शन पर रमेश अण्णा से बात करके किराया ₹300 से घटाकर ईमानदार मीटर दर (₹60) पर लाइए!',
        dialogues: [
          {
            step: 1,
            speaker: 'Ramesh Anna',
            speakerAvatar: '🛺',
            kannadaText: 'ಏನ್ ಸಾರ್? ಎಲ್ಲಿಗೆ ಹೋಗ್ಬೇಕು? ಒನ್-ಅಂಡ್-ಹಾಫ್ ಆಗುತ್ತೆ!',
            transliteration: 'Yen saar? Yellige hogbeku? One-and-half aaguthe!',
            englishTranslation: 'What sir? Where do you want to go? It will be one-and-half fare!',
            hindiTranslation: 'क्या सर? कहाँ जाना है? डेढ़ गुना (वन-एंड-हाफ) लगेगा!',
            hintEn: 'Greet him politely first with "Anna" (brother) and ask to go to Koramangala.',
            hintHi: 'पहले "अण्णा" कहकर नमस्ते कीजिए और कोरमंगला चलने को कहिए।',
            choices: [
              {
                id: 'c1-correct',
                kannada: 'ನಮಸ್ಕಾರ ಅಣ್ಣ! ಕೋರಮಂಗಲಕ್ಕೆ ಹೋಗ್ಬೇಕು, ಬರ್ತೀರಾ?',
                transliteration: 'Namaskara anna! Koramangalakke hogbeku, bartheera?',
                english: 'Namaskara brother! Want to go to Koramangala, will you come?',
                hindiDevanagari: 'नमस्कार अण्णा! कोरमंगलाकके होगबेकु, बर्तीरा?',
                hindiMeaning: 'नमस्ते अण्णा! कोरमंगला जाना है, चलेंगे क्या?',
                meterImpact: -100,
                isCorrect: true,
                xp: 25,
                feedbackEn: '🎯 Ramesh Anna’s mustache twitches with respect. "Bartheeni" (I will come)!',
                feedbackHi: '🎯 रमेश अण्णा की मूंछें सम्मान से हिलीं। "बर्तीनी" (चलूँगा)!',
                phraseLearned: {
                  kannada: 'ಬರ್ತೀರಾ?',
                  transliteration: 'Bartheera?',
                  english: 'Will you come? (Respectful plural/formal)',
                  hindi: 'चलेंगे क्या? / आएँगे क्या? (सम्मानजनक)',
                  sharedNote: 'Compare with Hindi "पधारेंगे क्या?"'
                }
              },
              {
                id: 'c1-wrong-1',
                kannada: 'I want to go Koramangala. Put meter now!',
                transliteration: 'English demand',
                english: 'Speaking stiff English demanding meter',
                hindiDevanagari: 'कड़क अंग्रेजी में मीटर की मांग',
                hindiMeaning: 'अंग्रेजी में रौब झाड़ना',
                meterImpact: +150,
                isCorrect: false,
                xp: 5,
                feedbackEn: '❌ Ramesh Anna laughs: "Go by helicopter then saar! ₹450!"',
                feedbackHi: '❌ रमेश अण्णा हँसे: "तो हेलीकॉप्टर से जाओ सर! ₹450!"',
              }
            ]
          },
          {
            step: 2,
            speaker: 'Ramesh Anna',
            speakerAvatar: '🛺',
            kannadaText: 'ಕೋರಮಂಗಲಾನಾ? ಸಿಲ್ಕ್ ಬೋರ್ಡ್‌ನಲ್ಲಿ ಫುಲ್ ಟ್ರಾಫಿಕ್ ಇದೆ ಸಾರ್. ಇನ್ನೂರು ರೂಪಾಯಿ ಕೊಡಿ!',
            transliteration: 'Koramangalana? Silk Board-nalli full traffic ide saar. Innooru roopaayi kodi!',
            englishTranslation: 'Koramangala? Full traffic at Silk Board sir. Give 200 rupees!',
            hindiTranslation: 'कोरमंगला? सिल्क बोर्ड में भारी ट्रैफिक है सर। दो सौ रुपये दीजिए!',
            hintEn: 'Remind him about the meter politely using the magical word "Meter haaki".',
            hintHi: 'जादुई शब्द "मीटर हाकी" (मीटर डालिए) का प्रयोग कीजिए।',
            choices: [
              {
                id: 'c2-correct',
                kannada: 'ಅಣ್ಣ, ಮೀಟರ್ ಹಾಕಿ. ಸ್ವಲ್ಪ ಅಡ್ಜಸ್ಟ್ ಮಾಡಿ ಬನ್ನಿ.',
                transliteration: 'Anna, meter haaki. Swalpa adjust maadi banni.',
                english: 'Brother, please put the meter. Adjust a little and come.',
                hindiDevanagari: 'अण्णा, मीटर हाकी। स्वल्प एडजस्ट माडी बन्नी।',
                hindiMeaning: 'भैया, मीटर लगाइए। थोड़ा एडजस्ट करके चलिए।',
                meterImpact: -90,
                isCorrect: true,
                xp: 35,
                feedbackEn: '🔥 BINGO! "Swalpa adjust maadi" is Bengaluru’s universal password! Meter drops drastically!',
                feedbackHi: '🔥 कमाल! "स्वल्प एडजस्ट माडी" बेंगलुरु का जादुई पासवर्ड है! किराया तुरंत गिरा!',
                phraseLearned: {
                  kannada: 'ಸ್ವಲ್ಪ ಅಡ್ಜಸ್ಟ್ ಮಾಡಿ',
                  transliteration: 'Swalpa adjust maadi',
                  english: 'Please adjust a little (Universal Bengaluru code phrase)',
                  hindi: 'थोड़ा एडजस्ट कर लीजिए (बेंगलुरु का महामंत्र)',
                  sharedNote: 'Swalpa comes from Sanskrit स्वल्प (अल्प = थोड़ा).'
                }
              }
            ]
          },
          {
            step: 3,
            speaker: 'Ramesh Anna',
            speakerAvatar: '🛺',
            kannadaText: 'ಸರಿ ಬಿಡಿ, ನೀವು ನಮ್ಮವರೇ ತರ ಮಾತಾಡ್ತೀರ. ಬನ್ನಿ ಕೂತ್ಕೊಳ್ಳಿ!',
            transliteration: 'Sari bidi, neevu nammavare thara maathadtheera. Banni koothkolli!',
            englishTranslation: 'Alright leave it, you speak like one of our own! Come, sit!',
            hindiTranslation: 'अच्छा छोड़िए, आप तो अपनों की तरह बात करते हैं। आइए बैठिए!',
            hintEn: 'Thank him warmly with "Dhanyavada" or confirm destination happily.',
            hintHi: 'उन्हें "ಧನ್ಯವಾದಗಳು" (धन्यवाद) कहिए या खुश होकर हामी भरिए।',
            choices: [
              {
                id: 'c3-correct',
                kannada: 'ತುಂಬಾ ಧನ್ಯವಾದ ಅಣ್ಣ! ಬನ್ನಿ ಹೋಗೋಣ.',
                transliteration: 'Tumba dhanyavada anna! Banni hogona.',
                english: 'Thank you so much brother! Let’s go.',
                hindiDevanagari: 'तुंबा धन्यवाद अण्णा! बन्नी होगोणा।',
                hindiMeaning: 'बहुत धन्यवाद भैया! चलिए चलते हैं।',
                meterImpact: -50,
                isCorrect: true,
                xp: 40,
                feedbackEn: '🏆 VICTORY! Auto fare set to legitimate meter rate ₹60! Ramesh Anna turns on Kannada FM radio.',
                feedbackHi: '🏆 जीत! किराया केवल ईमानदार मीटर दर ₹60 हुआ! अण्णा ने कन्नड़ एफएम ऑन कर दिया।',
                phraseLearned: {
                  kannada: 'ಬನ್ನಿ ಹೋಗೋಣ',
                  transliteration: 'Banni hogona',
                  english: 'Come, let’s go together',
                  hindi: 'आइए, चलें',
                  sharedNote: 'Dhanyavada (ಧನ್ಯವಾದ) is identical in Hindi & Kannada!'
                }
              }
            ]
          }
        ]
      },
      {
        id: 'ep-1-2',
        title: 'Gandhi Bazaar Kirana & Veggie Bargain',
        titleKn: 'ಗಾಂಧಿ ಬಜಾರ್ ತರಕಾರಿ ಅಂಗಡಿ',
        titleHi: 'गांधी बाज़ार सब्ज़ी मंडी और मोलभाव',
        character: {
          name: 'Venkatesh Setty',
          nameKn: 'ವೆಂಕಟೇಶ್ ಶೆಟ್ಟಿ',
          role: 'Veteran Vegetable Vendor of Gandhi Bazaar',
          avatar: '🥦',
          mood: 'sharp',
          catchphrase: 'Fresh tomato, fresh soppu saar!',
        },
        mechanicType: 'auto-meter',
        mechanicTitle: 'Vegetable Basket Price',
        initialMeter: 240,
        targetMeter: 120,
        description: 'Buy tomatoes, potatoes and get free coriander (kothambari soppu) by using authentic quantity words (kaalu, ardha, mukkaalu, ondhu kilo)!',
        descriptionHi: 'टमाटर, आलू खरीदिए और पाव (ಕಾಲು), आधा (ಅರ್ಧ), किलो (ಒಂದು ಕಿಲೋ) बोलकर मुफ़्त धनिया पत्ती लीजिए!',
        dialogues: [
          {
            step: 1,
            speaker: 'Venkatesh Setty',
            speakerAvatar: '🥦',
            kannadaText: 'ಬನ್ನಿ ಸಾರ್! ಫ್ರೆಶ್ ಟೊಮ್ಯಾಟೊ ಬಂದಿದೆ. ಎಷ್ಟು ಕಿಲೋ ಕೊಡ್ಲಿ?',
            transliteration: 'Banni saar! Fresh tomato bandhide. Eshtu kilo kodli?',
            englishTranslation: 'Come sir! Fresh tomatoes have arrived. How many kilos shall I give?',
            hindiTranslation: 'आइए सर! ताज़ा टमाटर आए हैं। कितने किलो दूँ?',
            hintEn: 'Ask for half a kilo: "Ardha kilo kodi" (ಅರ್ಧ ಕಿಲೋ ಕೊಡಿ).',
            hintHi: 'आधा किलो मांगिए: "ಅರ್ಧ ಕಿಲೋ ಕೊಡಿ" (अर्ध किलो कोडी)।',
            choices: [
              {
                id: 'c1-veg-correct',
                kannada: 'ಅರ್ಧ ಕಿಲೋ ಟೊಮ್ಯಾಟೊ ಮತ್ತು ಒಂದು ಕಿಲೋ ಆಲೂಗಡ್ಡೆ ಕೊಡಿ.',
                transliteration: 'Ardha kilo tomato matthe ondhu kilo aaloogadde kodi.',
                english: 'Give half a kilo of tomatoes and one kilo of potatoes.',
                hindiDevanagari: 'अर्ध किलो टोमैटो मत्तु ओंदु किलो आलूगड्डे कोडी।',
                hindiMeaning: 'आधा किलो टमाटर और एक किलो आलू दीजिए।',
                meterImpact: -60,
                isCorrect: true,
                xp: 30,
                feedbackEn: '⚖️ Setty scales it accurately: "Ardha kilo tomato pack maadideeni!"',
                feedbackHi: '⚖️ शेट्टी जी ने तुरंत तौला: "आधा किलो पैक कर दिया!"',
                phraseLearned: {
                  kannada: 'ಕಾಲು / ಅರ್ಧ / ಮುಕ್ಕಾಲು (Kaalu / Ardha / Mukkaalu)',
                  transliteration: 'Kaalu / Ardha / Mukkaalu',
                  english: 'Quarter (250g) / Half (500g) / Three-fourths (750g)',
                  hindi: 'पाव (१/४) / आधा (१/२) / पौना (३/४)',
                  sharedNote: 'Ardha = अर्ध (Sanskrit Sanskrit root)!'
                }
              }
            ]
          },
          {
            step: 2,
            speaker: 'Venkatesh Setty',
            speakerAvatar: '🥦',
            kannadaText: 'ಬೇರೆ ಏನಾದ್ರೂ ಬೇಕಾ ಸಾರ್? ಕ್ಯಾರೆಟ್, ಬೀನ್ಸ್‌ ತಗೋಳಿ!',
            transliteration: 'Bere yenaadru beka saar? Carrot, beans thagoli!',
            englishTranslation: 'Do you want anything else sir? Take carrots, beans!',
            hindiTranslation: 'कुछ और चाहिए क्या सर? गाजर, बीन्स ले लीजिए!',
            hintEn: 'Ask for free coriander leaves (the classic Indian bargain!): "Swalpa kothambari soppu haaki".',
            hintHi: 'धनिया पत्ता मांगिए: "ಸ್ವಲ್ಪ ಕೊತ್ತಂಬರಿ ಸೊಪ್ಪು ಹಾಕಿ" (स्वल्प कोत्तंबरि सोप्पु हाकी)।',
            choices: [
              {
                id: 'c2-veg-correct',
                kannada: 'ಬೇಡ ಅಣ್ಣ. ಜೊತೆಗೆ ಸ್ವಲ್ಪ ಕೊತ್ತಂಬರಿ ಸೊಪ್ಪು ಫ್ರೀಯಾಗಿ ಹಾಕಿ!',
                transliteration: 'Beda anna. Jothege swalpa kothambari soppu free-aagi haaki!',
                english: 'Don’t want bro. Along with this put a little coriander leaves free!',
                hindiDevanagari: 'बेड अण्णा। जोतेगे स्वल्प कोत्तंबरि सोप्पु फ़्री-आगि हाकी!',
                hindiMeaning: 'नहीं भैया। साथ में थोड़ा हरा धनिया मुफ़्त में डाल दीजिए!',
                meterImpact: -60,
                isCorrect: true,
                xp: 35,
                feedbackEn: '🌿 Setty smiles broadly and throws in a big bunch of fresh green coriander! "Thagoli saar!"',
                feedbackHi: '🌿 शेट्टी जी हँसे और धनिया की गड्डी थैले में डाल दी: "तगोळि सर!"',
                phraseLearned: {
                  kannada: 'ಸೊಪ್ಪು (Soppu)',
                  transliteration: 'Soppu',
                  english: 'Leafy greens / Herbs (Coriander = Kothambari soppu)',
                  hindi: 'हरी पत्तेदार सब्ज़ी / धनिया',
                  sharedNote: 'Every Bangalorean asks for free soppu!'
                }
              }
            ]
          }
        ]
      },
      {
        id: 'ep-1-3',
        title: 'Swiggy & Dunzo GPS Delivery Rescue',
        titleKn: 'ಸ್ವಿಗ್ಗಿ ಡೆಲಿವರಿ ಗೈಡೆನ್ಸ್',
        titleHi: 'स्विगी व डंज़ो डिलीवरी बॉय को रास्ता बताना',
        character: {
          name: 'Manjunath Delivery Pilot',
          nameKn: 'ಮಂಜುನಾಥ್',
          role: 'Hero with helmet, big insulated bag and lost GPS',
          avatar: '🛵',
          mood: 'lost',
          catchphrase: 'Location sigthilla saar, yelli iddeera?',
        },
        mechanicType: 'auto-meter',
        mechanicTitle: 'Delivery Arrival Distance',
        initialMeter: 800, // 800m away
        targetMeter: 0,
        description: 'The delivery rider is wandering in 4th Cross. Guide him to your apartment gate using navigation terms (mundhe, hinde, hathra, right, left)!',
        descriptionHi: 'डिलीवरी बॉय लोकेशन ढूंढ रहा है। उसे सीधे अपने अपार्टमेंट गेट पर बुलाइए!',
        dialogues: [
          {
            step: 1,
            speaker: 'Manjunath Delivery',
            speakerAvatar: '🛵',
            kannadaText: 'ಹಲೋ ಸಾರ್! ಲೊಕೇಷನ್ ಸಿಗ್ತಿಲ್ಲ. ನೀಲಿ ಕಲರ್ ಬಿಲ್ಡಿಂಗ್ ಹತ್ರ ಇದ್ದೀನಿ, ಎಲ್ಲಿ ಬರ್ಲಿ?',
            transliteration: 'Hello saar! Location sigthilla. Neeli color building hathra iddeeni, yelli barli?',
            englishTranslation: 'Hello sir! Can’t find location. I am near blue building, where should I come?',
            hindiTranslation: 'हेलो सर! लोकेशन नहीं मिल रहा। नीले मकान के पास हूँ, कहाँ आऊँ?',
            hintEn: 'Direct him straight ahead and take a right: "Mundhe banni, right thagolli".',
            hintHi: 'आगे आइए और दाएँ मुड़िए: "ಮುಂದೆ ಬನ್ನಿ, ರೈಟ್ ತಗೊಳ್ಳಿ" बोलिए।',
            choices: [
              {
                id: 'c1-del-correct',
                kannada: 'ಅಲ್ಲಿಂದ ಸ್ವಲ್ಪ ಮುಂದೆ ಬನ್ನಿ, ಬೇಕರಿ ಹತ್ರ ರೈಟ್ ತಗೊಳ್ಳಿ.',
                transliteration: 'Allinda swalpa mundhe banni, bakery hathra right thagolli.',
                english: 'From there come a little ahead, take a right near the bakery.',
                hindiDevanagari: 'अल्लिंद स्वल्प मुंदे बन्नी, बेकरी हत्र राइट तगोळ्ळि।',
                hindiMeaning: 'वहाँ से थोड़ा आगे आइए, बेकरी के पास दाएँ मुड़िए।',
                meterImpact: -400,
                isCorrect: true,
                xp: 35,
                feedbackEn: '🛵 The bike vrooms closer: "Haudhu saar, bakery kanisthu!" (Yes sir, I see the bakery!)',
                feedbackHi: '🛵 बाइक आगे बढ़ी: "हाँ सर, बेकरी दिख गई!"',
                phraseLearned: {
                  kannada: 'ಮುಂದೆ / ಹಿಂದೆ (Mundhe / Hinde)',
                  transliteration: 'Mundhe / Hinde',
                  english: 'Ahead / Behind',
                  hindi: 'आगे / पीछे',
                  sharedNote: 'Hathra = पास (Near).'
                }
              }
            ]
          },
          {
            step: 2,
            speaker: 'Manjunath Delivery',
            speakerAvatar: '🛵',
            kannadaText: 'ಗೇಟ್ ಹತ್ರ ಬಂದಿದ್ದೀನಿ ಸಾರ್! ಓಟಿಪಿ ಹೇಳಿ.',
            transliteration: 'Gate hathra bandhiddeeni saar! OTP heli.',
            englishTranslation: 'I have arrived near the gate sir! Tell me the OTP.',
            hindiTranslation: 'गेट के पास आ गया हूँ सर! ओटीपी बताइए।',
            hintEn: 'Say: "Eegle barthini" (I am coming right now) and give thanks.',
            hintHi: '"ಈಗಲೇ ಬರ್ತೀನಿ" (अभी आता हूँ) कहिए।',
            choices: [
              {
                id: 'c2-del-correct',
                kannada: 'ನಾನು ಈಗಲೇ ಕೆಳಗೆ ಬರ್ತೀನಿ. ಓಟಿಪಿ 4289. ಧನ್ಯವಾದ ಅಣ್ಣ!',
                transliteration: 'Naanu eegale kelage bartheeni. OTP 4289. Dhanyavada anna!',
                english: 'I am coming down right now. OTP is 4289. Thank you brother!',
                hindiDevanagari: 'नानु ईगले केळगे बर्तिनी। ओटीपी 4289। धन्यवाद अण्णा!',
                hindiMeaning: 'मैं अभी नीचे आता हूँ। ओटीपी 4289 है। धन्यवाद भैया!',
                meterImpact: -400,
                isCorrect: true,
                xp: 40,
                feedbackEn: '🎉 Hot biryani handed over with a warm smile! "Thank you saar, 5-star rating kodi!"',
                feedbackHi: '🎉 गर्मा-गर्म खाना हाथ में आ गया! "थैंक यू सर, 5-स्टार रेटिंग दीजिए!"',
                phraseLearned: {
                  kannada: 'ಈಗಲೇ ಬರ್ತೀನಿ (Eegale bartheeni)',
                  transliteration: 'Eegale bartheeni',
                  english: 'I will come right now / coming immediately',
                  hindi: 'मैं अभी तुरंत आता हूँ',
                  sharedNote: 'Eega = अभी, Eegale = अभी के अभी.'
                }
              }
            ]
          }
        ]
      }
    ]
  },

  // ==========================================
  // TIER 2: FOODIE & DAILY BANTER (ELEMENTARY)
  // ==========================================
  {
    id: 'tier-2',
    tierNumber: 2,
    title: 'Foodie & Daily Banter (Elementary)',
    titleKn: 'ಊಟ ಮತ್ತು ದಿನನಿತ್ಯದ ಹರಟೆ',
    titleHi: 'खान-पान और दैनिक गपशप (प्राथमिक)',
    subtitle: 'Darshinis, Military hotels, office coffee chats & the sacred "Oota Aaytha?"',
    badge: 'Filter Coffee Regular',
    color: 'from-amber-600 to-amber-800',
    borderColor: 'border-amber-600',
    icon: '☕',
    episodes: [
      {
        id: 'ep-2',
        title: 'Darshini Dosa Rush & Standup Survival',
        titleKn: 'ದರ್ಶಿನಿ ದೋಸೆ ರಶ್',
        titleHi: 'दर्शनी दोसा रश और फ़िल्टर कॉफ़ी',
        character: {
          name: 'Manja (Counter Master)',
          nameKn: 'ಮಂಜ',
          role: 'Darshini Cashier & Coffee Juggler',
          avatar: '☕',
          mood: 'fast',
          catchphrase: 'Ondhu masala! Ondhu filter coffee! Next token!',
        },
        mechanicType: 'coffee-heat',
        mechanicTitle: 'Filter Coffee Heat Timer',
        initialMeter: 100,
        targetMeter: 80,
        description: 'Order your breakfast at peak 9:00 AM rush in Jayanagar before your filter coffee turns cold!',
        descriptionHi: 'सुबह 9 बजे की भीड़ में फ़िल्टर कॉफ़ी और मसाला दोसे का ऑर्डर दीजिए!',
        dialogues: [
          {
            step: 1,
            speaker: 'Manja Counter',
            speakerAvatar: '☕',
            kannadaText: 'ಹೇಳಿ ಸಾರ್! ಏನ್ ಬೇಕು? ಬೇಗ ಹೇಳಿ, ಹಿಂದೆ ಕ್ಯೂ ಇದೆ!',
            transliteration: 'Heli saar! Yen beku? Bega heli, hinde queue ide!',
            englishTranslation: 'Tell me sir! What do you want? Say quickly, there is a queue behind!',
            hindiTranslation: 'बोलिए सर! क्या चाहिए? जल्दी बोलिए, पीछे लाइन लगी है!',
            hintEn: 'Order one crispy Masala Dosa and hot coffee using "Ondhu" (one) and "kodi" (please give).',
            hintHi: '"ಒಂದು" (एक) और "ಕೊಡಿ" (दीजिए) लगाकर मसाला दोसा और कॉफ़ी मांगिए।',
            choices: [
              {
                id: 'c1-dosa-correct',
                kannada: 'ಒಂದು ಮಸಾಲೆ ದೋಸೆ ಮತ್ತೆ ಒಂದು ಬಿಸಿ ಫಿಲ್ಟರ್ ಕಾಫಿ ಕೊಡಿ.',
                transliteration: 'Ondhu masala dose matthe ondhu bisi filter coffee kodi.',
                english: 'Please give one masala dosa and one hot filter coffee.',
                hindiDevanagari: 'ओंदु मसाला दोसे मत्तु ओंदु बिसि फ़िल्टर कॉफ़ी कोडी।',
                hindiMeaning: 'एक मसाला दोसा और एक गर्म फ़िल्टर कॉफ़ी दीजिए।',
                meterImpact: 0,
                isCorrect: true,
                xp: 30,
                feedbackEn: '⚡ Super fast! Manja punches the token machine instantly: "Token number 42!"',
                feedbackHi: '⚡ सुपर स्पीड! मंजा ने तुरंत टोकन मशीन काटी: "टोकन नंबर 42!"',
                phraseLearned: {
                  kannada: 'ಬಿಸಿ ಬಿಸಿ (Bisi bisi)',
                  transliteration: 'Bisi bisi',
                  english: 'Piping hot / Freshly made',
                  hindi: 'गर्मा-गर्म',
                  sharedNote: 'Like Hindi "गरमा गरम"!'
                }
              }
            ]
          },
          {
            step: 2,
            speaker: 'Manja Counter',
            speakerAvatar: '☕',
            kannadaText: 'ದೋಸೆಗೆ ಖಾರ ಚಟ್ನಿ ಬೇಕಾ ಅಥವಾ ಸ್ವೀಟ್ ಚಟ್ನಿ ಬೇಕಾ?',
            transliteration: 'Dosege khaara chutney beka athava sweet chutney beka?',
            englishTranslation: 'For dosa, do you want spicy chutney or sweet chutney?',
            hindiTranslation: 'दोसे के लिए तीखी चटनी चाहिए या मीठी चटनी?',
            hintEn: 'Say you want spicy chutney and more sambar ("Swalpa jaasthi sambar").',
            hintHi: 'तीखी चटनी चाहिए और थोड़ा ज्यादा सांबर मांगिए।',
            choices: [
              {
                id: 'c2-chutney-correct',
                kannada: 'ಖಾರ ಚಟ್ನಿ ಬೇಕು, ಜೊತೆಗೆ ಸ್ವಲ್ಪ ಜಾಸ್ತಿ ಸಾಂಬಾರ್ ಹಾಕಿ!',
                transliteration: 'Khaara chutney beku, jothege swalpa jaasthi sambar haaki!',
                english: 'I want spicy chutney, along with that put a little extra sambar!',
                hindiDevanagari: 'खारा चटनी बेकु, जोतेगे स्वल्प जास्ती सांबर हाकी!',
                hindiMeaning: 'तीखी चटनी चाहिए, साथ में थोड़ा ज्यादा सांबर डालिए!',
                meterImpact: 0,
                isCorrect: true,
                xp: 35,
                feedbackEn: '🌟 Authentic Bangalorean! The server dips the ladle deep into the steaming drum.',
                feedbackHi: '🌟 पक्के बेंगलोरियन! वेटर ने गरम सांबर की कलछी भरकर कटोरी में डाल दी।',
                phraseLearned: {
                  kannada: 'ಬೇಕು / ಬೇಡ (Beku / Beda)',
                  transliteration: 'Beku / Beda',
                  english: 'Want / Don’t want',
                  hindi: 'चाहिए / नहीं चाहिए',
                  sharedNote: 'Most essential food words in Kannada!'
                }
              }
            ]
          },
          {
            step: 3,
            speaker: 'Colleague Naveen',
            speakerAvatar: '💻',
            kannadaText: 'ಹೇ ಮಚ್ಚಾ! ಸಿಕ್ಕಾಪಟ್ಟೆ ರಶ್ ಇತ್ತು ಅಲ್ವಾ? ಊಟ ಆಯ್ತಾ?',
            transliteration: 'Hey macha! Sikkapatte rush itthu alva? Oota aaytha?',
            englishTranslation: 'Hey buddy! Crazy rush was there right? Did you have your food/meal?',
            hindiTranslation: 'अरे मच्चा! बहुत भयंकर भीड़ थी ना? खाना हो गया क्या?',
            hintEn: 'Respond to the legendary "Oota aaytha?" with "Aaythu, thumba chennagide!" (Done, it was very good!)',
            hintHi: 'कन्नड़ के सबसे आत्मीय सवाल "ಊಟ ಆಯ್ತಾ?" का उत्तर दीजिए कि "हो गया, बहुत अच्छा था!"',
            choices: [
              {
                id: 'c3-oota-correct',
                kannada: 'ಆಯ್ತು ಮಚ್ಚಾ! ಮಸಾಲೆ ದೋಸೆ ತುಂಬಾ ಚೆನ್ನಾಗಿದೆ. ನಿಂದು ಆಯ್ತಾ?',
                transliteration: 'Aaythu macha! Masale dose tumba chennagide. Nindu aaytha?',
                english: 'Done buddy! Masala dosa is very good. Yours done?',
                hindiDevanagari: 'आय्तु मच्चा! मसाले दोसे तुंबा चेन्नागिदे। निंदु आय्ता?',
                hindiMeaning: 'हो गया भाई! मसाला दोसा बहुत स्वादिष्ट है। तुम्हारा हुआ क्या?',
                meterImpact: 0,
                isCorrect: true,
                xp: 40,
                feedbackEn: '🎉 PURE GOLD! "Oota aaytha?" is the ultimate greeting of caring in Karnataka. Naveen grins and gives a high five!',
                feedbackHi: '🎉 शत प्रतिशत सही! कर्नाटक में "ಊಟ ಆಯ್ತಾ?" केवल खाना नहीं, हाल-चाल पूछने का सबसे प्यार भरा तरीका है!',
                phraseLearned: {
                  kannada: 'ಊಟ ಆಯ್ತಾ? (Oota aaytha?)',
                  transliteration: 'Oota aaytha?',
                  english: 'Had your food? (Universal Kannada greeting of care)',
                  hindi: 'खाना हो गया क्या? (स्नेहपूर्ण अभिवादन)',
                  sharedNote: 'Answer: "Aaythu" (Done) or "Illa" (Not yet).'
                }
              }
            ]
          }
        ]
      },
      {
        id: 'ep-2-2',
        title: 'Shivaji Military Hotel Sunday Feast',
        titleKn: 'ಮಿಲಿಟರಿ ಹೋಟೆಲ್ ಬಿರಿಯಾನಿ',
        titleHi: 'मिलिट्री होटल संडे बिरयानी दावत',
        character: {
          name: 'Raghavendra Server',
          nameKn: 'ರಾಘವೇಂದ್ರ',
          role: 'Third-generation Donne Biryani Specialist',
          avatar: '🍗',
          mood: 'warm',
          catchphrase: 'Bisi bisi donne biryani, nati koli saaru ready saar!',
        },
        mechanicType: 'coffee-heat',
        mechanicTitle: 'Food Aroma Score',
        initialMeter: 70,
        targetMeter: 100,
        description: 'Order Donne Biryani and pepper chicken at an authentic Bengaluru Military Hotel and ask for the bill politely!',
        descriptionHi: 'दोन्ने बिरयानी और चिकन का ऑर्डर दीजिए और भोजन की तारीफ करते हुए बिल मांगिए!',
        dialogues: [
          {
            step: 1,
            speaker: 'Raghavendra Server',
            speakerAvatar: '🍗',
            kannadaText: 'ನಮಸ್ಕಾರ ಸ್ವಾಮಿ! ಇವತ್ತು ನಾಟಿ ಕೋಳಿ ಬಿರಿಯಾನಿ ಮತ್ತು ಮಟನ್ ಚಾಪ್ಸ್ ಸ್ಪೆಷಲ್. ಏನ್ ತರ್ಲಿ?',
            transliteration: 'Namaskara swami! Ivatthu nati koli biryani matthe mutton chops special. Yen tharli?',
            englishTranslation: 'Greetings sir! Today country chicken biryani and mutton chops are special. What shall I bring?',
            hindiTranslation: 'नमस्ते स्वामी! आज नाटी चिकन बिरयानी और मटन चॉप्स स्पेशल हैं। क्या लाऊँ?',
            hintEn: 'Order one biryani and spicy pepper fry: "Ondhu biryani kodi".',
            hintHi: 'एक बिरयानी और पेपर फ्राई मांगिए।',
            choices: [
              {
                id: 'c1-biryani-correct',
                kannada: 'ಒಂದು ನಾಟಿ ಕೋಳಿ ಬಿರಿಯಾನಿ ಮತ್ತೆ ಪೆಪ್ಪರ್ ಚಿಕನ್ ಕೊಡಿ.',
                transliteration: 'Ondhu nati koli biryani matthe pepper chicken kodi.',
                english: 'Please give one nati chicken biryani and pepper chicken.',
                hindiDevanagari: 'ओंदु नाटी कोळी बिरयानी मत्तु पेपर चिकन कोडी।',
                hindiMeaning: 'एक देशी चिकन बिरयानी और काली मिर्च चिकन दीजिए।',
                meterImpact: +15,
                isCorrect: true,
                xp: 35,
                feedbackEn: '🍃 Steaming arecanut palm leaf donne arrives filled with fragrant mint biryani!',
                feedbackHi: '🍃 पत्ते के दोने (Donne) में गर्मा-गर्म खुशबूदार बिरयानी परोसी गई!',
                phraseLearned: {
                  kannada: 'ಏನ್ ತರ್ಲಿ? (Yen tharli?)',
                  transliteration: 'Yen tharli?',
                  english: 'What shall I bring? (From tharo = to bring)',
                  hindi: 'क्या लाऊँ?',
                  sharedNote: 'Thanni = लाओ / ले आइए.'
                }
              }
            ]
          },
          {
            step: 2,
            speaker: 'Raghavendra Server',
            speakerAvatar: '🍗',
            kannadaText: 'ಊಟ ಹೇಗಿತ್ತು ಸಾರ್? ಖಾರ ಜಾಸ್ತಿ ಇತ್ತಾ?',
            transliteration: 'Oota hegithu saar? Khaara jaasthi ittha?',
            englishTranslation: 'How was the food sir? Was the spice too much?',
            hindiTranslation: 'खाना कैसा लगा सर? तीखा ज्यादा था क्या?',
            hintEn: 'Praise the taste: "Tumba ruchi aagide" (very tasty) and ask for the bill: "Bille eshtu?".',
            hintHi: 'तारीफ कीजिए कि बहुत स्वादिष्ट है: "ತುಂಬಾ ರುಚಿ ಆಗಿದೆ" और बिल पूछिए।',
            choices: [
              {
                id: 'c2-biryani-correct',
                kannada: 'ತುಂಬಾ ರುಚಿ ಆಗಿದೆ! ಬಿಲ್ ಎಷ್ಟು ಆಯ್ತು ಅಣ್ಣ?',
                transliteration: 'Tumba ruchi aagide! Bill eshtu aaythu anna?',
                english: 'Very delicious! How much did the bill come to, brother?',
                hindiDevanagari: 'तुंबा रुचि आगिदे! बिल एष्टु आय्तु अण्णा?',
                hindiMeaning: 'बहुत स्वादिष्ट है! बिल कितना हुआ भैया?',
                meterImpact: +15,
                isCorrect: true,
                xp: 40,
                feedbackEn: '💰 The server smiles proudly: "Thank you saar! Malleswaram special!"',
                feedbackHi: '💰 वेटर मुस्कुराया: "धन्यवाद सर! हमारे यहाँ का स्वाद ही ऐसा है!"',
                phraseLearned: {
                  kannada: 'ರುಚಿ (Ruchi)',
                  transliteration: 'Ruchi',
                  english: 'Taste / Delicious',
                  hindi: 'स्वाद / रुचि (Shared Sanskrit root)',
                  sharedNote: 'Exact same root in Hindi (रुचिकर / स्वादिष्ट).'
                }
              }
            ]
          }
        ]
      },
      {
        id: 'ep-2-3',
        title: 'Tech Park Cafeteria & Water Cooler Gossip',
        titleKn: 'ಟೆಕ್ ಪಾರ್ಕ್ ಆಫೀಸ್ ಹರಟೆ',
        titleHi: 'टेक पार्क कैफ़ेटेरिया और ऑफ़िस गपशप',
        character: {
          name: 'Shruti Tech Lead',
          nameKn: 'ಶ್ರುತಿ',
          role: 'Senior Developer with coffee mug and sprint deadline',
          avatar: '💻',
          mood: 'busy',
          catchphrase: 'Sprint release eega ide guru, adjust maadi!',
        },
        mechanicType: 'coffee-heat',
        mechanicTitle: 'Colleague Bonding Level',
        initialMeter: 60,
        targetMeter: 100,
        description: 'Chat with local teammates in Manyata Tech Park during the 4:00 PM chai break using natural conversational phrases!',
        descriptionHi: 'मान्यता टेक पार्क में शाम की चाय ब्रेक के दौरान साथी डेवलपर्स से मस्त कन्नड़ में बातें कीजिए!',
        dialogues: [
          {
            step: 1,
            speaker: 'Shruti',
            speakerAvatar: '💻',
            kannadaText: 'ಹೇ! ಕೆಲಸ ಮುಗೀತಾ? ತುಂಬಾ ಸುಸ್ತಾಗಿದೆ, ಒಂದು ಕಪ್ ಚಹಾ ಕುಡಿಯೋಣ ಬನ್ನಿ!',
            transliteration: 'Hey! Kelasa mugeetha? Tumba susthaagide, ondhu cup chaha kudiyona banni!',
            englishTranslation: 'Hey! Is work finished? Feeling very tired, come let’s drink a cup of tea!',
            hindiTranslation: 'अरे! काम खत्म हुआ क्या? बहुत थकान हो रही है, चलो एक कप चाय पीते हैं!',
            hintEn: 'Agree happily: "Haudhu, hogona!" (Yes, let’s go!)',
            hintHi: 'हाँ चलिए: "ಹೌದು, ಹೋಗೋಣ!" (हौदु, होगोणा!) बोलिए।',
            choices: [
              {
                id: 'c1-office-correct',
                kannada: 'ಹೌದು ಶ್ರುತಿ, ನನಗೂ ಸುಸ್ತಾಗಿದೆ. ಬನ್ನಿ ಹೋಗೋಣ!',
                transliteration: 'Haudhu Shruti, nanagoo susthaagide. Banni hogona!',
                english: 'Yes Shruti, I am also tired. Come let’s go!',
                hindiDevanagari: 'हौद़ु श्रुति, ननगू सुस्तागिदे। बन्नी होगोणा!',
                hindiMeaning: 'हाँ श्रुति, मैं भी थक गया हूँ। चलिए चलते हैं!',
                meterImpact: +20,
                isCorrect: true,
                xp: 35,
                feedbackEn: '☕ Shruti smiles: "Yes! Ginger lemon chai at Chai Point!"',
                feedbackHi: '☕ श्रुति खुश हुई: "हाँ! चाय पॉइंट पर अदरक चाय पीते हैं!"',
                phraseLearned: {
                  kannada: 'ಕೆಲಸ ಮುಗೀತಾ? (Kelasa mugeetha?)',
                  transliteration: 'Kelasa mugeetha?',
                  english: 'Did work finish?',
                  hindi: 'काम पूरा हो गया क्या?',
                  sharedNote: 'Kelasa = काम (Work), Mugiyithu = ख़त्म हुआ (Finished).'
                }
              }
            ]
          },
          {
            step: 2,
            speaker: 'Shruti',
            speakerAvatar: '💻',
            kannadaText: 'ವೀಕೆಂಡ್‌ಗೆ ಏನು ಪ್ಲಾನ್? ಮೈಸೂರಿಗೆ ಹೋಗ್ತಿದ್ದೀರಾ ಅಥವಾ ಮನೆಯಲ್ಲೇ ಇರ್ತೀರಾ?',
            transliteration: 'Weekend-ge yenu plan? Mysurige hogthiddeera athava maneyalle irtheera?',
            englishTranslation: 'What plan for the weekend? Are you going to Mysuru or staying at home?',
            hindiTranslation: 'वीकेंड का क्या प्लान है? मैसूर जा रहे हैं या घर पर ही रहेंगे?',
            hintEn: 'Say you are resting at home: "Maneyalli aaraam maadtheeni".',
            hintHi: 'घर पर आराम करेंगे: "ಮನೆಯಲ್ಲಿ ಆರಾಮ್ ಮಾಡ್ತೀನಿ" (मनेयल्लि आराम माडतीनी)।',
            choices: [
              {
                id: 'c2-office-correct',
                kannada: 'ಈ ವೀಕೆಂಡ್ ಮನೆಯಲ್ಲಿ ಆರಾಮ್ ಮಾಡ್ತೀನಿ. ಟ್ರಾಫಿಕ್ ತುಂಬಾ ಕಷ್ಟ ಗುರು!',
                transliteration: 'Ee weekend maneyalli aaraam maadtheeni. Traffic tumba kashta guru!',
                english: 'This weekend I will relax at home. Traffic is too tough bro!',
                hindiDevanagari: 'ई वीकेंड मनेयल्लि आराम माडतीनी। ट्रैफ़िक तुंबा कष्ट गुरु!',
                hindiMeaning: 'इस वीकेंड घर पर आराम करूँगा। ट्रैफ़िक बहुत आफत है यार!',
                meterImpact: +20,
                isCorrect: true,
                xp: 40,
                feedbackEn: '🤝 Resounding agreement! "Sathya guru! Traffic nodidre bayamaagutthe!" (True bro, traffic is scary!)',
                feedbackHi: '🤝 साथी हंस पड़े: "सच कहा यार! यहाँ का ट्रैफ़िक देखकर डर लगता है!"',
                phraseLearned: {
                  kannada: 'ಮನೆಯಲ್ಲಿ (Maneyalli)',
                  transliteration: 'Maneyalli',
                  english: 'At home (Mane = house + -alli = in/at)',
                  hindi: 'घर में / घर पर',
                  sharedNote: 'The suffix -alli is the Locative case (में/पर) in Kannada.'
                }
              }
            ]
          }
        ]
      }
    ]
  },

  // ==========================================
  // TIER 3: STREET SMART GRAMMAR (INTERMEDIATE)
  // ==========================================
  {
    id: 'tier-3',
    tierNumber: 3,
    title: 'Street Smart (Intermediate)',
    titleKn: 'ರಸ್ತೆ ಜಾಣ್ಮೆ (ಮಧ್ಯಮ ಹಂತ)',
    titleHi: 'स्ट्रीट स्मार्ट और व्याकरण (मध्यम स्तर)',
    subtitle: 'Tackle Bengaluru landlords, past tense road trips & medical clinic visits',
    badge: 'Security Deposit Guardian',
    color: 'from-emerald-600 to-green-700',
    borderColor: 'border-emerald-500',
    icon: '🏠',
    episodes: [
      {
        id: 'ep-3',
        title: 'Landlord & PG Deposit Wars',
        titleKn: 'ಮನೆ ಬಾಡಿಗೆ ಮತ್ತು ಡೆಪಾಸಿಟ್ ಕದನ',
        titleHi: 'मकान मालिक और सिक्योरिटी डिपॉज़िट की जंग',
        character: {
          name: 'Suresh Murthy',
          nameKn: 'ಸುರೇಶ್ ಮೂರ್ತಿ',
          role: 'Landlord with 4 PGs & strict 10-month deposit rule',
          avatar: '🏠',
          mood: 'strict',
          catchphrase: 'Painting charges, cleaning charges, 1 month rent cut!',
        },
        mechanicType: 'deposit-health',
        mechanicTitle: 'Security Deposit Health',
        initialMeter: 50000,
        targetMeter: 50000,
        description: 'Negotiate the return of your ₹50,000 deposit from landlord Suresh Murthy without letting him deduct ₹15,000 for imaginary wall scratches!',
        descriptionHi: 'मकान मालिक सुरेश मूर्ति से अपने ₹50,000 का पूरा डिपॉज़िट बचाइए!',
        dialogues: [
          {
            step: 1,
            speaker: 'Suresh Landlord',
            speakerAvatar: '🏠',
            kannadaText: 'ನೋಡಿ ಸ್ವಾಮಿ, ನೀವು ಮನೆ ಖಾಲಿ ಮಾಡ್ತಿದ್ದೀರ. ಆದ್ರೆ ವಾಲ್ ಮೇಲೆ ಸಣ್ಣ ಮಾರ್ಕ್ ಇದೆ. ಪೇಂಟಿಂಗ್ ಚಾರ್ಜ್ ಹತ್ತು ಸಾವಿರ ಕಟ್ ಮಾಡ್ತೀನಿ!',
            transliteration: 'Nodi swami, neevu mane khaali maadthiddeera. Aadre wall mele sanna mark ide. Painting charge hatthu saavira cut maadtheeni!',
            englishTranslation: 'Look mister, you are vacating the house. But on the wall there is a small mark. I will cut ten thousand painting charges!',
            hindiTranslation: 'देखिए स्वामी, आप घर खाली कर रहे हैं। पर दीवार पर छोटा निशान है। पेंटिंग का 10,000 काटूँगा!',
            hintEn: 'Politely explain using "Yaakandre" (because) that you cleaned everything yesterday and it was like that before.',
            hintHi: '"ಯಾಕಂದ್ರೆ" (क्योंकि / Yaakandre) का उपयोग करके विनम्रता से अपनी बात रखिए।',
            choices: [
              {
                id: 'c1-deposit-correct',
                kannada: 'ಸರ್, ನಮಸ್ಕಾರ. ಯಾಕಂದ್ರೆ ನಾನು ಬಂದಾಗಲೇ ಆ ಮಾರ್ಕ್ ಇತ್ತು. ನಿನ್ನೆ ಪೂರ್ತಿ ಕ್ಲೀನ್ ಮಾಡಿದೀನಿ.',
                transliteration: 'Sir, namaskara. Yaakandre naanu bandaagale aa mark itthu. Ninne poorthi clean maadideeni.',
                english: 'Sir, greetings. Because that mark was already there when I came. Yesterday I cleaned completely.',
                hindiDevanagari: 'सर, नमस्कार। याकंद्रे नानु बंदागले आ मार्क इत्तु। निन्ने पूर्ती क्लीन माडिदीनी।',
                hindiMeaning: 'सर, नमस्कार। क्योंकि जब मैं आया था तब से ही वह निशान था। कल मैंने पूरा साफ़ किया है।',
                meterImpact: 0,
                isCorrect: true,
                xp: 40,
                feedbackEn: '🎯 Landlord Murthy checks his spectacles: "Haudha? (Is that so?)... Well, if you say so."',
                feedbackHi: '🎯 मकान मालिक ने चश्मा ठीक किया: "हौद़ा? (ऐसा है क्या?)... अच्छा ठीक है।"',
                phraseLearned: {
                  kannada: 'ಯಾಕಂದ್ರೆ... (Yaakandre...)',
                  transliteration: 'Yaakandre...',
                  english: 'Because... (Essential connective for reasons/excuses)',
                  hindi: 'क्योंकि... / इस वजह से कि...',
                  sharedNote: 'Combines "Yaake" (Why) + "Andhre" (If you say).'
                }
              }
            ]
          },
          {
            step: 2,
            speaker: 'Suresh Landlord',
            speakerAvatar: '🏠',
            kannadaText: 'ಸರಿ, ಆದ್ರೆ ಕರೆಂಟ್ ಬಿಲ್ ಮತ್ತು ವಾಟರ್ ಬಿಲ್ ಯಾರು ಕಟ್ತಾರೆ?',
            transliteration: 'Sari, aadre current bill matthe water bill yaaru katthaare?',
            englishTranslation: 'Okay, but who will pay the electricity bill and water bill?',
            hindiTranslation: 'ठीक है, पर बिजली का बिल और पानी का बिल कौन भरेगा?',
            hintEn: 'Tell him you already paid it online and will share the receipt: "Naanu eegle katthini / kattideeni".',
            hintHi: 'बोलिए कि मैंने भर दिया है: "ನಾನು ಆಲ್ರೆಡಿ ಕಟ್ಟಿದೀನಿ" (मैंने भर दिया है)।',
            choices: [
              {
                id: 'c2-bill-correct',
                kannada: 'ನಾನು ಆಲ್ರೆಡಿ ಬಿಲ್ ಕಟ್ಟಿದೀನಿ ಸರ್. ರಶೀದಿ ವಾಟ್ಸಾಪ್ ಮಾಡ್ತೀನಿ. ದಯವಿಟ್ಟು ಫುಲ್ ಡೆಪಾಸಿಟ್ ಕಳಿಸಿ.',
                transliteration: 'Naanu already bill kattideeni sir. Rasheedi WhatsApp maadtheeni. Dayavittu full deposit kalisi.',
                english: 'I have already paid the bill sir. I will WhatsApp the receipt. Please send full deposit.',
                hindiDevanagari: 'नानु ऑलरेडी बिल कट्टिदीनी सर। रशीदी वॉट्सऐप माडतीनी। दयविट्टु फुल डिपॉज़िट कळिसि।',
                hindiMeaning: 'मैंने बिल पहले ही भर दिया है सर। रसीद वॉट्सऐप करता हूँ। कृपया पूरा डिपॉज़िट भेज दीजिए।',
                meterImpact: 0,
                isCorrect: true,
                xp: 45,
                feedbackEn: '💰 BINGO! Full ₹50,000 GPay notification pings on your phone! Landlord praises your Kannada.',
                feedbackHi: '💰 बधाई! फोन पर पूरे ₹50,000 जीपे (GPay) का मैसेज आ गया! अण्णा खुश हुए।',
                phraseLearned: {
                  kannada: 'ದಯವಿಟ್ಟು (Dayavittu)',
                  transliteration: 'Dayavittu',
                  english: 'Please / Kindly',
                  hindi: 'कृपया',
                  sharedNote: 'Same root as Daya (दया) in Hindi/Sanskrit!'
                }
              }
            ]
          }
        ]
      },
      {
        id: 'ep-3-2',
        title: 'Chikmagalur Coffee Estate Road Trip',
        titleKn: 'ಚಿಕ್ಕಮಗಳೂರು ಪ್ರವಾಸ',
        titleHi: 'चिकमगलूर रोड ट्रिप और भूतकाल (Past Tense)',
        character: {
          name: 'Chethan Travel Guide',
          nameKn: 'ಚೇತನ್',
          role: 'Western Ghats Trekker & Coffee Estate Host',
          avatar: '⛰️',
          mood: 'adventurous',
          catchphrase: 'Mullayanagiri trek sakkath aagithu guru!',
        },
        mechanicType: 'deposit-health',
        mechanicTitle: 'Travel Memories Log',
        initialMeter: 50,
        targetMeter: 100,
        description: 'Narrate your weekend Western Ghats journey using past tense verbs (hodevu = we went, nodidevu = we saw, thindevu = we ate)!',
        descriptionHi: 'कन्नड़ भूतकाल (Past Tense) का प्रयोग करके वीकेंड ट्रिप का अनुभव सुनाइए!',
        dialogues: [
          {
            step: 1,
            speaker: 'Chethan Guide',
            speakerAvatar: '⛰️',
            kannadaText: 'ಬೆಂಗಳೂರಿನಿಂದ ಯಾವಾಗ ಹೊರಟ್ರೀ? ಜರ್ನಿ ಹೇಗಿತ್ತು?',
            transliteration: 'Bengalurininda yaavaga horatri? Journey hegithu?',
            englishTranslation: 'When did you set out from Bengaluru? How was the journey?',
            hindiTranslation: 'बेंगलुरु से कब निकले? यात्रा कैसी रही?',
            hintEn: 'Say: We started at 5 AM and went by car ("Naavu belagge aaidhu gantege hodevu").',
            hintHi: 'हम सुबह 5 बजे निकले: "ನಾವು ಬೆಳಗ್ಗೆ ಐದು ಗಂಟೆಗೆ ಹೊರಟೆವು".',
            choices: [
              {
                id: 'c1-trip-correct',
                kannada: 'ನಾವು ಬೆಳಗ್ಗೆ ಐದು ಗಂಟೆಗೆ ಹೊರಟೆವು. ದಾರಿಯಲ್ಲಿ ಬಿಸಿ ತಟ್ಟೆ ಇಡ್ಲಿ ತಿಂದೆವು!',
                transliteration: 'Naavu belagge aaidhu gantege horatevu. Daariyalli bisi thatte idli thindevu!',
                english: 'We set out at 5 AM. On the way we ate hot thatte idlis!',
                hindiDevanagari: 'नावू बेळग्गे ऐदु गंतेगे होरटेवु। दारियल्लि बिसि तट्टे इडली तिंदेवु!',
                hindiMeaning: 'हम सुबह 5 बजे निकले। रास्ते में हमने गर्म तट्टे इडली खाई!',
                meterImpact: +25,
                isCorrect: true,
                xp: 40,
                feedbackEn: '⛰️ Chethan nods enthusiastically: "Bidadi Thatte Idli! Classic highway ritual!"',
                feedbackHi: '⛰️ चेथन हँसे: "बिडदी की तट्टे इडली! हाईवे का असली मज़ा!"',
                phraseLearned: {
                  kannada: 'ಹೊರಟೆವು / ತಿಂದೆವು (-evu ending)',
                  transliteration: 'Horatevu / Thindevu',
                  english: 'We started / We ate (Plural Past Tense)',
                  hindi: 'हम निकले / हमने खाया (बहुवचन भूतकाल)',
                  sharedNote: 'The suffix -evu marks "We did" (ನಾವು ಮಾಡಿದವು/ಹೋದೆವು).'
                }
              }
            ]
          },
          {
            step: 2,
            speaker: 'Chethan Guide',
            speakerAvatar: '⛰️',
            kannadaText: 'ಮುಳ್ಳಯ್ಯನಗಿರಿ ಶಿಖರ ನೋಡಿದ್ರಾ? ತುಂಬಾ ಚಳಿ ಇತ್ತಾ?',
            transliteration: 'Mullayanagiri shikhara nodidra? Tumba chali ittha?',
            englishTranslation: 'Did you see Mullayanagiri peak? Was it very cold?',
            hindiTranslation: 'क्या आपने मुल्लयनगिरि चोटी देखी? बहुत ठंड थी क्या?',
            hintEn: 'Say: Yes we saw it, weather was awesome ("Haudhu, nodidevu! Weather sakkath aagithu").',
            hintHi: 'हाँ हमने देखा, मौसम बहुत मस्त था: "ಹೌದು, ನೋಡಿದೆವು!"',
            choices: [
              {
                id: 'c2-trip-correct',
                kannada: 'ಹೌದು, ಶಿಖರ ನೋಡಿದೆವು! ತುಂಬಾ ಚಳಿ ಇತ್ತು, ಮಳೆ ಕೂಡ ಬಂತು.',
                transliteration: 'Haudhu, shikhara nodidevu! Tumba chali itthu, male kooda banthu.',
                english: 'Yes, we saw the peak! It was very cold, rain also came.',
                hindiDevanagari: 'हौद़ु, शिखर नोडिदेवु! तुंबा चळि इत्तु, मळे कूडा बंतु।',
                hindiMeaning: 'हाँ, हमने चोटी देखी! बहुत ठंड थी, बारिश भी आ गई थी।',
                meterImpact: +25,
                isCorrect: true,
                xp: 45,
                feedbackEn: '🌟 Full 100% past tense narrative mastered! Chethan pours fresh estate filter coffee!',
                feedbackHi: '🌟 भूतकाल का सटीक प्रयोग! चेथन ने ताज़ा कॉफ़ी का कप बढ़ाया!',
                phraseLearned: {
                  kannada: 'ಮಳೆ ಬಂತು (Male banthu)',
                  transliteration: 'Male banthu',
                  english: 'Rain came / It rained',
                  hindi: 'बारिश आई / बारिश हुई',
                  sharedNote: 'Male = बारिश, Banthu = आई (came).'
                }
              }
            ]
          }
        ]
      },
      {
        id: 'ep-3-3',
        title: 'Mallige Medical & Clinic Visit',
        titleKn: 'ಮಲ್ಲಿಗೆ ಮೆಡಿಕಲ್ ಕ್ಲಿನಿಕ್',
        titleHi: 'मेडिकल स्टोर और डॉक्टर से बातचीत',
        character: {
          name: 'Dr. Anupama',
          nameKn: 'ಡಾ. ಅನುಪಮಾ',
          role: 'Friendly Family Physician at Mallige Clinic',
          avatar: '🩺',
          mood: 'caring',
          catchphrase: 'Yenu samasye ide saar? Thale novu idheya?',
        },
        mechanicType: 'deposit-health',
        mechanicTitle: 'Patient Recovery Health',
        initialMeter: 40,
        targetMeter: 100,
        description: 'Explain your health symptoms (fever, headache, stomach ache) and ask for medicine instructions in Kannada!',
        descriptionHi: 'बुखार, सिरदर्द जैसे लक्षणों को कन्नड़ में बताइए और दवाइयाँ लीजिए!',
        dialogues: [
          {
            step: 1,
            speaker: 'Dr. Anupama',
            speakerAvatar: '🩺',
            kannadaText: 'ನಮಸ್ಕಾರ! ಬನ್ನಿ ಕೂತ್ಕೊಳ್ಳಿ. ನಿಮಗೆ ಏನು ತೊಂದರೆ ಇದೆ? ಜ್ವರ ಇದೆಯಾ?',
            transliteration: 'Namaskara! Banni koothkolli. Nimage yenu thondhare ide? Jvara idheya?',
            englishTranslation: 'Hello! Come sit down. What problem do you have? Do you have fever?',
            hindiTranslation: 'नमस्ते! आइए बैठिए। आपको क्या तकलीफ़ है? बुखार है क्या?',
            hintEn: 'Explain you have headache and throat pain: "Thale novu ide, gonthu novu ide".',
            hintHi: 'सिरदर्द और गले में दर्द है: "ತಲೆ ನೋವು ಮತ್ತು ಗಂಟಲು ನೋವು ಇದೆ".',
            choices: [
              {
                id: 'c1-med-correct',
                kannada: 'ಡಾಕ್ಟರ್, ನಿನ್ನೆಯಿಂದ ಸ್ವಲ್ಪ ಜ್ವರ ಮತ್ತು ತಲೆ ನೋವು ಇದೆ.',
                transliteration: 'Doctor, ninneyinda swalpa jvara matthe thale novu ide.',
                english: 'Doctor, since yesterday I have a little fever and headache.',
                hindiDevanagari: 'डॉक्टर, निन्नेयिंद स्वल्प ज्वर मत्तु तले नोवु इदे।',
                hindiMeaning: 'डॉक्टर, कल से थोड़ा बुखार और सिरदर्द है।',
                meterImpact: +30,
                isCorrect: true,
                xp: 40,
                feedbackEn: '🩺 Dr. Anupama checks your pulse: "Bedi, normal flu ide. Maathre kodtheeni." (Don’t worry, simple flu. I will give tablets.)',
                feedbackHi: '🩺 डॉक्टर ने जांचा: "चिंता मत कीजिए, साधारण मौसमी फ्लू है। दवा देती हूँ।"',
                phraseLearned: {
                  kannada: 'ತಲೆ ನೋವು (Thale novu)',
                  transliteration: 'Thale novu',
                  english: 'Headache (Thale = head + Novu = pain)',
                  hindi: 'सिरदर्द (तले = सिर + नोवु = दर्द)',
                  sharedNote: 'Hotte novu = पेट दर्द (Stomach ache).'
                }
              }
            ]
          },
          {
            step: 2,
            speaker: 'Dr. Anupama',
            speakerAvatar: '🩺',
            kannadaText: 'ಈ ಮಾತ್ರೆ ದಿನಕ್ಕೆ ಎರಡು ಬಾರಿ ತಗೊಳ್ಳಿ — ಊಟ ಆದ್ಮೇಲೆ. ಬಿಸಿ ನೀರು ಕುಡಿಯಿರಿ.',
            transliteration: 'Ee maathre dhinakke eradu baari thagolli — oota aadmele. Bisi neeru kudiyiri.',
            englishTranslation: 'Take this tablet twice a day — after meals. Drink warm water.',
            hindiTranslation: 'यह गोली दिन में दो बार लीजिए — खाना खाने के बाद। गुनगुना पानी पीजिए।',
            hintEn: 'Thank the doctor politely: "Tumba dhanyavada doctor, eegle thagoltheeni".',
            hintHi: 'धन्यवाद कहिए: "ತುಂಬಾ ಧನ್ಯವಾದ ಡಾಕ್ಟರ್".',
            choices: [
              {
                id: 'c2-med-correct',
                kannada: 'ತುಂಬಾ ಧನ್ಯವಾದ ಡಾಕ್ಟರ್. ಬಿಸಿ ನೀರು ಕುಡಿತೀನಿ.',
                transliteration: 'Tumba dhanyavada doctor. Bisi neeru kuditheeni.',
                english: 'Thank you very much doctor. I will drink hot water.',
                hindiDevanagari: 'तुंबा धन्यवाद डॉक्टर। बिसि नीरु कुडितीनी।',
                hindiMeaning: 'बहुत-बहुत धन्यवाद डॉक्टर। मैं गर्म पानी ही पीऊँगा।',
                meterImpact: +30,
                isCorrect: true,
                xp: 40,
                feedbackEn: '💊 Full recovery assured! You understand Kannada medical directions perfectly!',
                feedbackHi: '💊 सेहत में सुधार! आपने स्वास्थ्य संबंधी बातें बखूबी समझ लीं!',
                phraseLearned: {
                  kannada: 'ಊಟ ಆದ್ಮೇಲೆ (Oota aadmele)',
                  transliteration: 'Oota aadmele',
                  english: 'After food / After meal',
                  hindi: 'खाना खाने के बाद',
                  sharedNote: 'Aadmele = बाद में (Afterwards).'
                }
              }
            ]
          }
        ]
      }
    ]
  },

  // ==========================================
  // TIER 4: LOCAL LEGEND & CULTURE (UPPER-INTERMEDIATE)
  // ==========================================
  {
    id: 'tier-4',
    tierNumber: 4,
    title: 'Local Legend (Upper-Intermediate)',
    titleKn: 'ಸ್ಥಳೀಯ ಲೆಜೆಂಡ್ ಮತ್ತು ಸಂಸ್ಕೃತಿ',
    titleHi: 'लोकल लेजेंड और बेंगलुरु संस्कृति',
    subtitle: 'Sandalwood punchlines, Chinnaswamy RCB cheers & Kamalamma Ajji’s blessing',
    badge: 'Chindi Guru',
    color: 'from-purple-600 to-indigo-700',
    borderColor: 'border-purple-500',
    icon: '🎬',
    episodes: [
      {
        id: 'ep-4',
        title: 'Sandalwood & Bengaluru Slang Party',
        titleKn: 'ಸ್ಯಾಂಡಲ್‌ವುಡ್ ಮತ್ತು ಬೆಂಗಳೂರು ಸ್ಲ್ಯಾಂಗ್',
        titleHi: 'सैंडलवुड और बेंगलुरु स्लैंग महफ़िल',
        character: {
          name: 'Naveen & Gang',
          nameKn: 'ನವೀನ್ & ಗ್ಯಾಂಗ್',
          role: 'Chill Cinephiles at Toit Indiranagar',
          avatar: '🎬',
          mood: 'party',
          catchphrase: 'Sakkath guru! Chindi scene macha!',
        },
        mechanicType: 'slang-score',
        mechanicTitle: 'Local Street Cred',
        initialMeter: 40,
        targetMeter: 100,
        description: 'Drop authentic Kannada cinema punchlines and local slangs to boost your Bengaluru Street Cred to 100%!',
        descriptionHi: 'लोकल दोस्तों के साथ बातचीत में सही कन्नड़ स्लैंग और फ़िल्मी डायलॉग बोलिए!',
        dialogues: [
          {
            step: 1,
            speaker: 'Naveen',
            speakerAvatar: '🎬',
            kannadaText: 'ಮಚ್ಚಾ! ನಿನ್ನೆ ಹೊಸ ಕನ್ನಡ್ ಮೂವಿ ನೋಡ್ದೆ, ಏನು ಪರ್ಫಾರ್ಮೆನ್ಸ್ ಗುರು!',
            transliteration: 'Macha! Ninne hosa Kannada movie nod-de, yenu performance guru!',
            englishTranslation: 'Buddy! Yesterday I watched the new Kannada movie, what a performance bro!',
            hindiTranslation: 'भाई! कल नई कन्नड़ फ़िल्म देखी, क्या एक्टिंग थी यार!',
            hintEn: 'Compliment the movie using the ultimate hype word: "Sakkath" or "Chindi"!',
            hintHi: 'फ़िल्म की तारीफ करने के लिए कन्नड़ का सबसे धाकड़ शब्द बोलिए: "ಸಕ್ಕತ್" (सक्कत / सुपर) या "ಚಿಂಧಿ" (चिंधी)।',
            choices: [
              {
                id: 'c1-slang-correct',
                kannada: 'ಹೌದಾ ಮಚ್ಚಾ? ಸಕ್ಕತ್ ಆಗಿದೆ ಅಂತ ಎಲ್ಲರೂ ಹೇಳ್ತಿದ್ರು! ಪಕ್ಕಾ ಚಿಂಧಿ!',
                transliteration: 'Haudha macha? Sakkath aagide antha yellaroo helthidru! Pakka chindi!',
                english: 'Is it so buddy? Everyone was saying it is awesome! Totally mind-blowing!',
                hindiDevanagari: 'हौद़ा मच्चा? सक्कत आगिदे अंत एल्लारू हेळ्तिद्रु! पक्का चिंधी!',
                hindiMeaning: 'सच में भाई? सब कह रहे थे बहुत जबरदस्त है! एकदम फाड़ू!',
                meterImpact: +30,
                isCorrect: true,
                xp: 40,
                feedbackEn: '🔥 The whole table cheers: "Guru! He is speaking proper Bengaluru slang now!"',
                feedbackHi: '🔥 पूरी टेबल पर तालियां: "गुरु! यह तो असली बेंगलुरु स्लैंग बोल रहा है!"',
                phraseLearned: {
                  kannada: 'ಸಕ್ಕತ್ (Sakkath) / ಚಿಂಧಿ (Chindi)',
                  transliteration: 'Sakkath / Chindi',
                  english: 'Super / Awesome / Mind-blowing',
                  hindi: 'जबरदस्त / फाड़ू / धांसू',
                  sharedNote: 'Use for food, movies, weather, or good news!'
                }
              }
            ]
          },
          {
            step: 2,
            speaker: 'Friend Sneha',
            speakerAvatar: '🌟',
            kannadaText: 'ಆದ್ರೆ ಟಿಕೆಟ್ ಸಿಗೋದು ತುಂಬಾ ಕಷ್ಟ ಇತ್ತು. ಸಿಕ್ಕಾಪಟ್ಟೆ ರಶ್ ಇತ್ತು ಥಿಯೇಟರ್‌ನಲ್ಲಿ!',
            transliteration: 'Aadre ticket sigodu tumba kashta itthu. Sikkapatte rush itthu theatrenalli!',
            englishTranslation: 'But getting tickets was very difficult. Insane rush was there in theatre!',
            hindiTranslation: 'लेकिन टिकट मिलना बहुत मुश्किल था। थिएटर में बहुत भयंकर भीड़ थी!',
            hintEn: 'Sympathize with the classic South Indian expression "Ayyo!" and say no worries.',
            hintHi: 'सहानुभूति जताने के लिए सदाबहार "ಅಯ್ಯೋ" (अय्यो) का प्रयोग कीजिए।',
            choices: [
              {
                id: 'c2-ayyo-correct',
                kannada: 'ಅಯ್ಯೋ ಹೌದಾ! ಇಟ್ಸ್ ಓಕೆ, ನೆಕ್ಸ್ಟ್ ವೀಕೆಂಡ್ ನಾವು ಹೋಗೋಣ. ಸೀನ್ ಇಲ್ಲ ಮಚ್ಚಾ!',
                transliteration: 'Ayyo haudha! It’s okay, next weekend naavu hogona. Scene illa macha!',
                english: 'Ayyo really! It’s okay, next weekend we will go. No scene / No tension bro!',
                hindiDevanagari: 'अय्यो हौद़ा! इट्स ओके, नेक्स्ट वीकेंड नावू होगोणा। सीन इल्ला मच्चा!',
                hindiMeaning: 'अय्यो सच में! कोई बात नहीं, अगले वीकेंड हम चलेंगे। कोई टेंशन नहीं ब्रो!',
                meterImpact: +30,
                isCorrect: true,
                xp: 45,
                feedbackEn: '✨ "Scene illa macha" + "Ayyo" = 100% Bangalore Local Legend certification unlocked!',
                feedbackHi: '✨ "सीन इल्ला मच्चा" + "अय्यो" = बेंगलुरु लोकल लेजेंड का खिताब अनलॉक!',
                phraseLearned: {
                  kannada: 'ಸೀನ್ ಇಲ್ಲ (Scene illa)',
                  transliteration: 'Scene illa',
                  english: 'No problem / No tension / No drama',
                  hindi: 'कोई टेंशन नहीं / कोई लफड़ा नहीं',
                  sharedNote: 'Kanglish staple in colleges and tech parks.'
                }
              }
            ]
          }
        ]
      },
      {
        id: 'ep-4-2',
        title: 'Chinnaswamy Stadium Cricket Roar',
        titleKn: 'ಚಿನ್ನಸ್ವಾಮಿ ಸ್ಟೇಡಿಯಂ ಆರ್ಸಿಬಿ ಜ್ವರ',
        titleHi: 'चिन्नास्वामी स्टेडियम और आरसीबी का जोश',
        character: {
          name: 'Praveen Superfan',
          nameKn: 'ಪ್ರವೀಣ್',
          role: 'Die-hard RCB Supporter in Red & Gold Jersey',
          avatar: '🏏',
          mood: 'hyper',
          catchphrase: 'Ee sala cup namde guru! Virat Kohli ge jai!',
        },
        mechanicType: 'slang-score',
        mechanicTitle: 'Stadium Energy Decibels',
        initialMeter: 60,
        targetMeter: 100,
        description: 'Cheer at M. Chinnaswamy Stadium during a tense final over using Karnataka cricket anthems and cheers!',
        descriptionHi: 'चिन्नास्वामी स्टेडियम में आरसीबी के मैच में असली कन्नड़ नारों के साथ चीयर कीजिए!',
        dialogues: [
          {
            step: 1,
            speaker: 'Praveen Fan',
            speakerAvatar: '🏏',
            kannadaText: 'ಗುರು! ಲಾಸ್ಟ್ ಓವರ್‌ನಲ್ಲಿ 12 ರನ್ ಬೇಕು! ನಮ್ಮವರು ಗೆಲ್ತಾರಾ?',
            transliteration: 'Guru! Last over-nalli 12 runs beku! Nammavaru gelthaara?',
            englishTranslation: 'Bro! 12 runs needed in the last over! Will our team win?',
            hindiTranslation: 'गुरु! आख़िरी ओवर में 12 रन चाहिए! क्या हमारी टीम जीतेगी?',
            hintEn: 'Shout the historic anthem: "Ee Sala Cup Namde!" (This time the cup is ours!).',
            hintHi: 'मशहूर नारा लगाइए: "ಈ ಸಲ ಕಪ್ ನಮ್ದೇ!" (ई सल कप नम्दे!)।',
            choices: [
              {
                id: 'c1-rcb-correct',
                kannada: 'ಪಕ್ಕಾ ಗೆಲ್ತಾರೆ! ಈ ಸಲ ಕಪ್ ನಮ್ದೇ ಮಚ್ಚಾ! ಸಿಕ್ಸರ್ ಹಾಕು!',
                transliteration: 'Pakka gelthaare! Ee sala cup namde macha! Sixer haaku!',
                english: 'Definitely they will win! This time the cup is ours buddy! Hit a sixer!',
                hindiDevanagari: 'पक्का गेल्तारे! ई सल कप नम्दे मच्चा! सिक्सर हाकू!',
                hindiMeaning: 'पक्का जीतेंगे! इस बार कप हमारा है भाई! छक्का मारो!',
                meterImpact: +20,
                isCorrect: true,
                xp: 45,
                feedbackEn: '🏟️ 40,000 fans in the stands roar back in unison: "RCB! RCB! RCB!"',
                feedbackHi: '🏟️ 40,000 दर्शकों ने एक साथ गगनभेदी जयकारा लगाया!',
                phraseLearned: {
                  kannada: 'ಈ ಸಲ ಕಪ್ ನಮ್ದೇ (Ee sala cup namde)',
                  transliteration: 'Ee sala cup namde',
                  english: 'This time the cup is ours! (Iconic Bengaluru sports chant)',
                  hindi: 'इस बार कप हमारा ही है!',
                  sharedNote: 'Sala = बार / अवसर, Namde = हमारा ही.'
                }
              }
            ]
          },
          {
            step: 2,
            speaker: 'Praveen Fan',
            speakerAvatar: '🏏',
            kannadaText: 'ಬಾಲ್ ಗಾಳಿಯಲ್ಲಿದೆ... ಸಿಕ್ಸರ್! ನಾವು ಮ್ಯಾಚ್ ಗೆದ್ವಿ ಗುರು!',
            transliteration: 'Ball gaaliyallide... SIXER! Naavu match gedvi guru!',
            englishTranslation: 'Ball is in the air... SIXER! We won the match bro!',
            hindiTranslation: 'गेंद हवा में है... छक्का! हम मैच जीत गए गुरु!',
            hintEn: 'Celebrate: "Sakkath aaythu! Maja maadi!" (Awesome! Celebrate!)',
            hintHi: 'खुशी मनाइए: "ಮಜಾ ಮಾಡಿ!" (मज़ा करो!)।',
            choices: [
              {
                id: 'c2-rcb-correct',
                kannada: 'ಸೂಪರ್ ಗುರು! ನಾವು ಗೆದ್ವಿ! ಎಲ್ಲರೂ ಮಜಾ ಮಾಡಿ!',
                transliteration: 'Super guru! Naavu gedvi! Yellaroo maja maadi!',
                english: 'Super bro! We won! Everyone have fun and celebrate!',
                hindiDevanagari: 'सुपर गुरु! नावू गेद्वि! एल्लारू मज़ा माडी!',
                hindiMeaning: 'सुपर गुरु! हम जीत गए! सब लोग जश्न मनाओ!',
                meterImpact: +20,
                isCorrect: true,
                xp: 45,
                feedbackEn: '🎆 Fireworks light up Cubbon Road! You are certified Bengaluru sports royalty!',
                feedbackHi: '🎆 चिन्नास्वामी के आसमान पर आतिशबाजी! आप पक्के बेंगलोरियन बन गए!',
                phraseLearned: {
                  kannada: 'ನಾವು ಗೆದ್ವಿ (Naavu gedvi)',
                  transliteration: 'Naavu gedvi',
                  english: 'We won! (Past tense of gellu = to win)',
                  hindi: 'हम जीत गए!',
                  sharedNote: 'Gedvu / Gedvi = जीते.'
                }
              }
            ]
          }
        ]
      },
      {
        id: 'ep-4-3',
        title: 'Malleswaram Flower Market with Kamalamma Ajji',
        titleKn: 'ಮಲ್ಲೇಶ್ವರಂ ಹೂವಿನ ಮಾರುಕಟ್ಟೆ',
        titleHi: 'मल्लेश्वरम फूल बाज़ार और अज्जी का आशीर्वाद',
        character: {
          name: 'Kamalamma Ajji',
          nameKn: 'ಕಮಲಮ್ಮ ಅಜ್ಜಿ',
          role: 'Graceful Malleswaram Grandmother with jasmine flower basket',
          avatar: '👵',
          mood: 'sweet',
          catchphrase: 'Thumba olle huduga/hudugi, chennaagiru kano!',
        },
        mechanicType: 'slang-score',
        mechanicTitle: 'Ajji’s Blessing Meter',
        initialMeter: 50,
        targetMeter: 100,
        description: 'Interact with sweet neighborhood grandmother Kamalamma Ajji using affectionate family vocabulary (Amma, Ajji, Thatha, Anna)!',
        descriptionHi: 'मल्लेश्वरम की अज्जी (दादी) से परिवारिक आदरसूचक शब्दों में बात करके उनका आशीर्वाद लीजिए!',
        dialogues: [
          {
            step: 1,
            speaker: 'Kamalamma Ajji',
            speakerAvatar: '👵',
            kannadaText: 'ಮಗು, ನೀನು ತುಂಬಾ ಚೆನ್ನಾಗಿ ಕನ್ನಡ ಮಾತಾಡ್ತೀಯ. ಎಲ್ಲಿಂದ ಬಂದೆ? ನಿಮ್ಮ ಮನೆ ಎಲ್ಲಿದೆ?',
            transliteration: 'Magu, neenu tumba chennaagi Kannada maathaadtheeya. Yellinda bande? Nimma mane yellide?',
            englishTranslation: 'Child, you speak Kannada so nicely. Where did you come from? Where is your house?',
            hindiTranslation: 'बेटा, तुम बहुत अच्छी कन्नड़ बोलते हो। कहाँ से आए हो? तुम्हारा घर कहाँ है?',
            hintEn: 'Respond with deep respect: "Nanage Kannada tumba ishta Ajji" (I like Kannada very much grandmother).',
            hintHi: 'आदर से कहिए: "ನನಗೆ ಕನ್ನಡ ತುಂಬಾ ಇಷ್ಟ ಅಜ್ಜಿ" (मुझे कन्नड़ बहुत पसंद है अज्जी)।',
            choices: [
              {
                id: 'c1-ajji-correct',
                kannada: 'ನಮಸ್ಕಾರ ಅಜ್ಜಿ! ನಾನು ಇಲ್ಲೇ ಕೆಲಸ ಮಾಡ್ತಿದ್ದೀನಿ. ನನಗೆ ಕನ್ನಡ ಕಲಿಯೋಕೆ ತುಂಬಾ ಇಷ್ಟ.',
                transliteration: 'Namaskara Ajji! Naanu ille kelasa maadthiddeeni. Nanage Kannada kaliyoke tumba ishta.',
                english: 'Namaskara Grandmother! I work right here. I love learning Kannada very much.',
                hindiDevanagari: 'नमस्कार अज्जी! नानु इल्ले केलस माडतीदीनी। ननगे कन्नड़ कलियोके तुंबा इष्ट।',
                hindiMeaning: 'नमस्ते अज्जी! मैं यहीं काम करता हूँ। मुझे कन्नड़ सीखना बहुत पसंद है।',
                meterImpact: +25,
                isCorrect: true,
                xp: 45,
                feedbackEn: '👵 Kamalamma Ajji pats your head with a broad, beaming smile: "Thumba olleya maathu!" (Such lovely words!)',
                feedbackHi: '👵 अज्जी ने सिर पर हाथ फेरा: "बहुत संस्कारी बच्चे हो!"',
                phraseLearned: {
                  kannada: 'ಅಜ್ಜಿ / ತಾತ (Ajji / Thatha)',
                  transliteration: 'Ajji / Thatha',
                  english: 'Grandmother / Grandfather',
                  hindi: 'दादी (नानी) / दादा (नाना)',
                  sharedNote: 'Universal terms of affection for senior citizens in Karnataka.'
                }
              }
            ]
          },
          {
            step: 2,
            speaker: 'Kamalamma Ajji',
            speakerAvatar: '👵',
            kannadaText: 'ಈ ಮಲ್ಲಿಗೆ ಹೂ ತಗೋ ಮಗು. ನಿನಗೆ ಒಳ್ಳೆಯದಾಗಲಿ, ದೇವರು ಒಳ್ಳೇದು ಮಾಡ್ಲಿ!',
            transliteration: 'Ee mallige hoo thago magu. Nimage olleyadhaagali, devaru olledhu maadli!',
            englishTranslation: 'Take this jasmine flower child. May good happen to you, may God bless you!',
            hindiTranslation: 'यह चमेली (मल्लिगे) का फूल लो बच्चे। तुम्हारा कल्याण हो, भगवान भला करे!',
            hintEn: 'Thank her with hands folded: "Tumba dhanyavada Ajji, aashirvaada kodi".',
            hintHi: 'आशीर्वाद मांगिए: "ತುಂಬಾ ಧನ್ಯವಾದ ಅಜ್ಜಿ, ಆಶೀರ್ವಾದ ಕೊಡಿ".',
            choices: [
              {
                id: 'c2-ajji-correct',
                kannada: 'ತುಂಬಾ ಧನ್ಯವಾದ ಅಜ್ಜಿ! ನಿಮ್ಮ ಆಶೀರ್ವಾದ ಸದಾ ಇರಲಿ.',
                transliteration: 'Tumba dhanyavada Ajji! Nimma aashirvaada sadaa irali.',
                english: 'Thank you so much Grandmother! May your blessings always remain with me.',
                hindiDevanagari: 'तुंबा धन्यवाद अज्जी! निम्म आशीर्वाद सदा इरलि।',
                hindiMeaning: 'बहुत धन्यवाद अज्जी! आपका आशीर्वाद सदा बना रहे।',
                meterImpact: +25,
                isCorrect: true,
                xp: 50,
                feedbackEn: '🌸 Fragrant white Malleswaram jasmine in hand and 100% Ajji Approved rank attained!',
                feedbackHi: '🌸 चमेली की खुशबू और अज्जी का अनमोल आशीर्वाद प्राप्त हुआ!',
                phraseLearned: {
                  kannada: 'ಒಳ್ಳೆಯದಾಗಲಿ (Olleyadhaagali)',
                  transliteration: 'Olleyadhaagali',
                  english: 'May good happen to you / Best wishes',
                  hindi: 'आपका कल्याण हो / सब शुभ हो',
                  sharedNote: 'Olleya = अच्छा (Good), Aagali = हो (May it become).'
                }
              }
            ]
          }
        ]
      }
    ]
  },

  // ==========================================
  // TIER 5: SCRIPT, NEWS & PROVERBS (ADVANCED)
  // ==========================================
  {
    id: 'tier-5',
    tierNumber: 5,
    title: 'Script & Literature (Advanced)',
    titleKn: 'ಲಿಪಿ, ಮಾಧ್ಯಮ ಮತ್ತು ಗಾದೆಗಳು',
    titleHi: 'लिपि, समाचार और कन्नड़ कहावतें (एडवांस्ड)',
    subtitle: 'Decode real BMTC destination boards, read Metro signs & master formal vs spoken Kannada',
    badge: 'Namma Bengaluru Legend',
    color: 'from-rose-600 to-amber-600',
    borderColor: 'border-rose-500',
    icon: '🚌',
    episodes: [
      {
        id: 'ep-5',
        title: 'BMTC Bus Board Sprint',
        titleKn: 'ಬಿಎಂಟಿಸಿ ಬಸ್ ಬೋರ್ಡ್ ಸ್ಪ್ರಿಂಟ್',
        titleHi: 'बीएमटीसी बस बोर्ड स्प्रिंट (कन्नड़ लिपि पहचान)',
        character: {
          name: 'Shanthkumar Conductor',
          nameKn: 'ಶಾಂತಕುಮಾರ್ ಕಂಡಕ್ಟರ್',
          role: 'Senior BMTC Conductor with whistle and ticket puncher',
          avatar: '🚌',
          mood: 'whistle',
          catchphrase: 'Right! Right! Majestic! Indiranagar! Hatthi bega!',
        },
        mechanicType: 'bus-sprint',
        mechanicTitle: 'Bus Departure Countdown',
        initialMeter: 30,
        targetMeter: 0,
        description: 'Read the Kannada script on destination boards before the red BMTC Volvo bus whistles and departs!',
        descriptionHi: 'बस निकलने से पहले गंतव्य बोर्ड पर लिखी कन्नड़ लिपि को सही पहचानिए!',
        dialogues: [
          {
            step: 1,
            speaker: 'BMTC Conductor',
            speakerAvatar: '🚌',
            kannadaText: 'ಬೋರ್ಡ್ ನೋಡಿ ಹತ್ತಿ ಸಾರ್! ಬಸ್ಸು ಹೊರಡ್ತಾ ಇದೆ: [ ಮೆಜೆಸ್ಟಿಕ್ ]',
            transliteration: 'Board nodi hatthi saar! Bassu horadtha ide: [ MAJESTIC ]',
            englishTranslation: 'Look at the board and board sir! The bus is departing: [ MAJESTIC ]',
            hindiTranslation: 'बोर्ड देखकर चढ़िए सर! बस निकल रही है: [ ಮೆಜೆಸ್ಟಿಕ್ ]',
            hintEn: 'Decode the board: "ಮೆ" (Me) + "ಜೆ" (je) + "ಸ್ಟಿ" (sti) + "ಕ್" (k)',
            hintHi: 'अक्षरों को जोड़िए: "ಮೆ" (मे) + "ಜೆ" (जे) + "ಸ್ಟಿ" (स्टि) + "ಕ್" (क) = मेजेस्टिक',
            choices: [
              {
                id: 'c1-bus-majestic',
                kannada: 'ಮೆಜೆಸ್ಟಿಕ್ (Majestic / Kempegowda Bus Station)',
                transliteration: 'Majestic',
                english: 'Majestic (KBS)',
                hindiDevanagari: 'मेजेस्टिक (मजेस्टिक)',
                hindiMeaning: 'मेजेस्टिक (सेंट्रल बस स्टैंड)',
                meterImpact: 0,
                isCorrect: true,
                xp: 50,
                feedbackEn: '🎯 CORRECT! "ಮೆಜೆಸ್ಟಿಕ್" is Bengaluru’s grand central transit heart!',
                feedbackHi: '🎯 सही पहचाना! "ಮೆಜೆಸ್ಟಿಕ್" (मेजेस्टिक) बेंगलुरु का मुख्य केंद्र है!',
                phraseLearned: {
                  kannada: 'ಮೆಜೆಸ್ಟಿಕ್ (Majestic)',
                  transliteration: 'Majestic',
                  english: 'Majestic Station',
                  hindi: 'मेजेस्टिक',
                  sharedNote: 'Recognize the loop letter ಮ (Ma) + ೆ (e).'
                }
              }
            ]
          },
          {
            step: 2,
            speaker: 'BMTC Conductor',
            speakerAvatar: '🚌',
            kannadaText: 'ಮುಂದಿನ ಸ್ಟಾಪ್: [ ಇಂದಿರಾನಗರ ] - ಇಳಿಯೋರು ಬಾಗಿಲ ಹತ್ರ ಬನ್ನಿ!',
            transliteration: 'Mundhina stop: [ INDIRANAGAR ] - Iliyoru baagila hathra banni!',
            englishTranslation: 'Next stop: [ INDIRANAGAR ] - Those getting down come near door!',
            hindiTranslation: 'अगला स्टॉप: [ ಇಂದಿರಾನಗರ ] - उतरने वाले दरवाज़े के पास आइए!',
            hintEn: 'Starts with vowel "ಇ" (I) + "ಂದಿ" (ndi) + "ರಾ" (raa) + "ನಗರ" (nagara)',
            hintHi: 'स्वर "ಇ" (इ) + "ಂದಿ" (न्दि) + "ರಾ" (रा) + "ನಗರ" (नगर) = इंदिरानगर',
            choices: [
              {
                id: 'c2-bus-indiranagar',
                kannada: 'ಇಂದಿರಾನಗರ (Indiranagar 100ft Road)',
                transliteration: 'Indiranagar',
                english: 'Indiranagar',
                hindiDevanagari: 'इंदिरानगर',
                hindiMeaning: 'इंदिरानगर',
                meterImpact: 0,
                isCorrect: true,
                xp: 50,
                feedbackEn: '🏆 YOU CRACKED IT! You can now effortlessly navigate BMTC buses and Namma Metro green/purple lines!',
                feedbackHi: '🏆 अद्भुत! अब आप बिना किसी की मदद लिए बेंगलुरु मेट्रो और बीएमटीसी बसों के बोर्ड पढ़ सकते हैं!',
                phraseLearned: {
                  kannada: 'ಮುಂದಿನ ಸ್ಟಾಪ್ (Mundhina stop)',
                  transliteration: 'Mundhina stop',
                  english: 'Next stop (Announced in BMTC & Metro)',
                  hindi: 'अगला स्टॉप',
                  sharedNote: 'Mundhe (ಮುಂದೆ) = आगे / Ahead.'
                }
              }
            ]
          }
        ]
      },
      {
        id: 'ep-5-2',
        title: 'Prajavani Newspaper Headline Decoder',
        titleKn: 'ಪ್ರಜಾವಾಣಿ ಪತ್ರಿಕೆ ಮುಖ್ಯಾಂಶಗಳು',
        titleHi: 'कन्नड़ समाचार पत्र की सुर्खियाँ पढ़ना',
        character: {
          name: 'Ananthram Senior Editor',
          nameKn: 'ಅನಂತರಾಮ್',
          role: 'Veteran Newspaper Chief Editor',
          avatar: '📰',
          mood: 'intellectual',
          catchphrase: 'Bhaashe shuddhavagi irali, Karnataka belagali!',
        },
        mechanicType: 'bus-sprint',
        mechanicTitle: 'Headline Comprehension',
        initialMeter: 20,
        targetMeter: 0,
        description: 'Bridge the gap between spoken street Kannada and formal written Kannada by decoding newspaper headlines!',
        descriptionHi: 'बोलचाल की कन्नड़ और औपचारिक लिखित कन्नड़ के अंतर को समझकर अख़बार की सुर्खियां पढ़िए!',
        dialogues: [
          {
            step: 1,
            speaker: 'Ananthram Editor',
            speakerAvatar: '📰',
            kannadaText: 'ಮುಖ್ಯಾಂಶ ಓದಿ: "ಬೆಂಗಳೂರಿನಲ್ಲಿ ಮೆಟ್ರೋ ಎರಡನೇ ಹಂತದ ಕಾಮಗಾರಿ ಪೂರ್ಣಗೊಂಡಿದೆ."',
            transliteration: 'Mukhyaamsha odi: "Bengalurinalli Metro eradaneya hanthadha kaamagaari poornagondidhe."',
            englishTranslation: 'Read the headline: "In Bengaluru, Metro phase two construction work has completed."',
            hindiTranslation: 'मुख्य समाचार पढ़िए: "बेंगलुरु में मेट्रो के दूसरे चरण का निर्माण कार्य पूर्ण हो गया है।"',
            hintEn: 'Formal written verb "Poornagondidhe" corresponds to spoken "Complete aagide" (completed).',
            hintHi: 'लिखित "ಪೂರ್ಣಗೊಂಡಿದೆ" (पूर्णगोंदिदे) का अर्थ है "पूरा हो चुका है"।',
            choices: [
              {
                id: 'c1-news-correct',
                kannada: 'ಮೆಟ್ರೋ ಫೇಸ್ 2 ಕೆಲಸ ಕಂಪ್ಲೀಟ್ ಆಗಿದೆ. (Metro Phase 2 work is finished)',
                transliteration: 'Metro Phase 2 kelasa complete aagide.',
                english: 'Metro Phase 2 construction work is complete.',
                hindiDevanagari: 'मेट्रो फेज़ 2 काम पूरा हो गया है।',
                hindiMeaning: 'मेट्रो के दूसरे फेज़ का काम पूरा हो गया है।',
                meterImpact: 0,
                isCorrect: true,
                xp: 50,
                feedbackEn: '📰 Perfect linguistic decoding! You understand formal standard literary Kannada!',
                feedbackHi: '📰 एकदम सही अनुवाद! आप अब औपचारिक मानक कन्नड़ भी समझने लगे हैं!',
                phraseLearned: {
                  kannada: 'ಪೂರ್ಣಗೊಂಡಿದೆ (Poornagondidhe)',
                  transliteration: 'Poornagondidhe',
                  english: 'Has been completed (Formal standard syntax)',
                  hindi: 'संपन्न / पूर्ण हो चुका है',
                  sharedNote: 'Poorna = पूर्ण (Shared Sanskrit root) + Gondidhe = हो गया है.'
                }
              }
            ]
          }
        ]
      },
      {
        id: 'ep-5-3',
        title: 'Kannada Gaadegalu (Ancient Proverbs Mastery)',
        titleKn: 'ಕನ್ನಡದ ಅಮೃತ ಗಾದೆಗಳು',
        titleHi: 'कन्नड़ की अमर कहावतें (गादेगलु)',
        character: {
          name: 'Vidwan Shankara Shastri',
          nameKn: 'ಶಂಕರ ಶಾಸ್ತ್ರಿ',
          role: 'Kannada Sahitya Parishat Scholar',
          avatar: '📜',
          mood: 'wise',
          catchphrase: 'Gaadegalu vedhagalige samana (Proverbs equal the Vedas)!',
        },
        mechanicType: 'bus-sprint',
        mechanicTitle: 'Proverb Wisdom Meter',
        initialMeter: 10,
        targetMeter: 0,
        description: 'Master Karnataka’s most famous folk proverbs that will make any Kannadiga bow in admiration!',
        descriptionHi: 'कर्नाटक की सबसे मशहूर ऐतिहासिक कहावतों को सीखकर किसी भी कन्नड़ भाषी को चकित कर दीजिए!',
        dialogues: [
          {
            step: 1,
            speaker: 'Shankara Shastri',
            speakerAvatar: '📜',
            kannadaText: 'ಈ ಪ್ರಸಿದ್ಧ ಗಾದೆ ಮಾತಿನ ಅರ್ಥ ಹೇಳಿ: "ಕೈ ಕೆಸರಾದರೆ ಬಾಯಿ ಮೊಸರು."',
            transliteration: 'Ee prasiddha gaade maathina artha heli: "Kai kesaraadhare baayi mosaru."',
            englishTranslation: 'Explain the meaning of this famous proverb: "If the hands get muddy, the mouth gets curd/rice."',
            hindiTranslation: 'इस प्रसिद्ध कहावत का अर्थ बताइए: "कैकसरारे बायि मोसरु" (हाथ कीचड़ में होंगे तभी मुँह में दही-भात आएगा)।',
            hintEn: 'It means hard physical labor leads to sweet rewards: "Hard work brings prosperity" (कड़ी मेहनत का फल मीठा होता है).',
            hintHi: 'कड़ी मेहनत ही सफलता की कुंजी है।',
            choices: [
              {
                id: 'c1-gaade-correct',
                kannada: 'ಕಷ್ಟಪಟ್ಟು ಕೆಲಸ ಮಾಡಿದರೆ ಮಾತ್ರ ಸುಖ ಸಿಗುತ್ತೆ. (Hard work yields sweet fruits)',
                transliteration: 'Kashtapattu kelasa maadidare maathra sukha sigutthe.',
                english: 'Only if you work hard, you will achieve prosperity and happiness.',
                hindiDevanagari: 'कष्टपट्टु केलस माडिदरे मात्र सुख सिगुत्ते।',
                hindiMeaning: 'कठिन परिश्रम करने पर ही सुख और समृद्धि मिलती है।',
                meterImpact: 0,
                isCorrect: true,
                xp: 50,
                feedbackEn: '👑 CROWNED! The scholar smiles: "Adbhuta! You have grasped the philosophical soul of Karnataka!"',
                feedbackHi: '👑 विद्वान शास्त्री जी गदगद हुए: "अद्भुत! आपने कर्नाटक की आत्मा को पहचान लिया!"',
                phraseLearned: {
                  kannada: 'ಕೈ ಕೆಸರಾದರೆ ಬಾಯಿ ಮೊಸರು',
                  transliteration: 'Kai kesaraadhare baayi mosaru',
                  english: 'Muddy hands lead to curd rice (Hard work brings sweet rewards)',
                  hindi: 'हाथ कीचड़ में सनेगा तभी मुँह में दही आएगा (परिश्रम का फल मीठा)',
                  sharedNote: 'Most beloved agrarian proverb in Karnataka.'
                }
              }
            ]
          }
        ]
      }
    ]
  }
];

/**
 * Rank system definition based on user XP
 */
export const USER_RANKS = [
  {
    minXp: 0,
    maxXp: 200,
    title: 'Kannad Gothilla Rookie',
    titleKn: 'ಕನ್ನಡ ಗೊತ್ತಿಲ್ಲ ರೂಕಿ',
    titleHi: 'कन्नड गोत्तिल्ला नौसिखिया',
    badge: '🌱 Rookie',
    avatar: '🐣',
    descriptionEn: 'Still says "Kannad" with a hard D. Relies on hand gestures with Swiggy delivery.',
    descriptionHi: 'अभी "कन्नड" बोलते हैं। स्विगी डिलीवरी वाले से इशारों में बात होती है।'
  },
  {
    minXp: 201,
    maxXp: 500,
    title: 'Filter Coffee Regular',
    titleKn: 'ಫಿಲ್ಟರ್ ಕಾಫಿ ರೆಗ್ಯುಲರ್',
    titleHi: 'फ़िल्टर कॉफ़ी रेगुलर',
    badge: '☕ Regular',
    avatar: '☕',
    descriptionEn: 'Orders "Ondhu masala dose" smoothly at Brahmin’s Coffee Bar without hesitation.',
    descriptionHi: 'दर्शनी में बिना अटके "ओंदु मसाला दोसे" का टोकन ले लेते हैं।'
  },
  {
    minXp: 501,
    maxXp: 1000,
    title: 'Silk Board Survivor',
    titleKn: 'ಸಿಲ್ಕ್ ಬೋರ್ಡ್ ಸರ್ವೈವರ್',
    titleHi: 'सिल्क बोर्ड सर्वाइवर',
    badge: '🛺 Survivor',
    avatar: '🛺',
    descriptionEn: 'Negotiates with auto drivers using "Swalpa adjust maadi" and drops the fare by 50%.',
    descriptionHi: 'ऑटो वालों से "स्वल्प एडजस्ट माडी" बोलकर 50% किराया कम करा लेते हैं।'
  },
  {
    minXp: 1001,
    maxXp: 1800,
    title: 'Malleswaram Ajji Approved',
    titleKn: 'ಮಲ್ಲೇಶ್ವರಂ ಅಜ್ಜಿ ಅಪ್ರೂವ್ಡ್',
    titleHi: 'मल्लेश्वरम अज्जी अप्रूव्ड',
    badge: '👵 Approved',
    avatar: '👵',
    descriptionEn: 'The local flower seller and neighborhood grandmothers praise your polite pronunciation.',
    descriptionHi: 'पड़ोस की अज्जी (दादी) और फूल वाली अम्मा आपकी मीठी कन्नड़ की तारीफ करती हैं।'
  },
  {
    minXp: 1801,
    maxXp: 99999,
    title: 'Namma Bengaluru Legend',
    titleKn: 'ನಮ್ಮ ಬೆಂಗಳೂರು ಲೆಜೆಂಡ್',
    titleHi: 'नम्मा बेंगलुरु लेजेंड',
    badge: '👑 Legend',
    avatar: '👑',
    descriptionEn: 'Reads BMTC destination boards in 2 seconds flat. Uses "Chindi" and "Sakkath" like breathing.',
    descriptionHi: 'बीएमटीसी बस का बोर्ड 2 सेकंड में पढ़ लेते हैं। "चिंधी" और "सक्कत" आपकी रगों में दौड़ता है।'
  }
];

export function getUserRank(xp) {
  for (let i = USER_RANKS.length - 1; i >= 0; i--) {
    if (xp >= USER_RANKS[i].minXp) {
      return USER_RANKS[i];
    }
  }
  return USER_RANKS[0];
}
