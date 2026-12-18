# EdxKannada — Complete Spoken & Written Kannada Studio (Namma Bengaluru Edition)

A complete, offline-first, gamified web application that teaches spoken and written Kannada from Beginner to Advanced levels using **Hindi** or **English** as the bridge language, delivered through humorous, relatable Bengaluru story episodes, interactive grammar engines, and mini-games.

Built with **React 18 + Vite + Tailwind CSS**, zero external API keys, 100% client-side speech synthesis with Ajji Speed (0.75x), and local storage state persistence. Compiles cleanly into a lightweight static artifact (`dist/`) ready for static hosting at `kannada.edxpro.in`, Netlify, GitHub Pages, or cPanel.

---

## 🌟 Complete Learning Curriculum & Feature Matrix

### 1. Dual Bridge System (English Mode 🇬🇧 <-> Hindi Mode 🇮🇳)
- **Instant Navbar Switcher**: Switch seamlessly between **English Mode** and **Hindi Mode (हिन्दी)** at any moment.
- **Devanagari Phonetic Transcriptions**: Every phrase in Hindi mode displays Devanagari phonetics (e.g., *स्वल्प एडजस्ट माडी*) so North Indian learners can read immediately without confusion.
- **Shared Cognate Highlights ("Free XP Words")**: Flags Sanskrit and Hindi roots shared with Kannada (`Samaya` / समय, `Katha` / कथा, `Kashta` / कष्ट, `Prapancha` / प्रपंच, `Dhanyavada` / धन्यवाद, `Raste` / रास्ता).

### 2. 🏛️ Complete Script & Grammar Academy (`GrammarAcademy.jsx`)
- **Varnamale (Full Alphabet)**:
  - 14 Swaragalu (Vowels) with distinction between short `ಎ` / long `ಏ` and short `ಒ` / long `ಓ`.
  - 34 Vyanjanagalu (Consonants) organized by phonetic vargas.
  - Special spotlight on the retroflex liquid `ಳ` (La) vs `ಲ` (la).
  - Kagunitha (Gunithakshara vowel matras matrix on consonants).
- **Pronouns & Case Endings (Vibhakti)**:
  - `Naanu` (I) &rarr; `Nanna` (My) &rarr; `Nanage` (To me) &rarr; `Nannannu` (Me) &rarr; `Nanninda` (From me).
  - `Naavu` (We), `Neenu` / `Neevu` (You informal/formal), `Avanu` / `Avalu` / `Avaru` (He/She/They), `Idu` / `Adu` (This/That).
- **Verbs & 3-Tense Conjugations**:
  - Top 15 essential spoken verbs (`Maadu`, `Hogu`, `Baa`, `Thinnu`, `Kudi`, `Kodu`, `Thagol`, `Nodu`, `Heli`, `Keli`).
  - Conjugation matrix: Past (`-ide`), Present Continuous (`-thiddeeni`), Future/Habitual (`-theeni`), and Polite Imperative (`-i / -iri`).
- **Question Words & Modals**:
  - `Yaaru` (Who), `Yenu` (What), `Yelli` (Where), `Yaake` (Why), `Yaavaga` (When), `Hege` (How), `Eshtu` (How much), `Yaavudhu` (Which).
  - Modals: `Beku` vs `Beda`, `Gothu` vs `Gothilla`, `Ide` vs `Illa`, `Aaguthe` vs `Aagolla`.

### 3. 📖 15 Full Interactive Story Episodes Across 5 Tiers
- **Tier 1: Survival Mode (Beginner)**:
  - Ep 1.1: *The Silk Board Auto Boss* (Auto Fare Meter ₹300 &rarr; ₹60)
  - Ep 1.2: *Gandhi Bazaar Kirana & Veggie Bargain* (Quantities: `Kaalu`, `Ardha`, `Mukkaalu`, `Ondhu kilo`, `Kothambari soppu`)
  - Ep 1.3: *Swiggy & Dunzo Delivery Rescue* (Navigating riders: `Mundhe`, `Hinde`, `Hathra`, `Right`, `Left`, `OTP heli`)
- **Tier 2: Foodie & Daily Banter (Elementary)**:
  - Ep 2.1: *Darshini Dosa Rush & Filter Coffee* (Coffee Heat Timer)
  - Ep 2.2: *Shivaji Military Hotel Sunday Feast* (Ordering Donne Biryani, non-veg terms, `Bille eshtu?`)
  - Ep 2.3: *Tech Park Cafeteria Gossip* (`Weekend yenu plan?`, `Kelasa mugeetha?`, `Traffic sakkath itthu`)
- **Tier 3: Street Smart Grammar & Tenses (Intermediate)**:
  - Ep 3.1: *Landlord & PG Deposit Wars* (Security Deposit Bar; excuses with `Yaakandre` & `Aadre`)
  - Ep 3.2: *Chikmagalur Coffee Estate Road Trip* (Plural past tense: `Hodevu`, `Nodidevu`, `Thindevu`)
  - Ep 3.3: *Mallige Medical Clinic Visit* (Symptoms: `Thale novu`, `Jvara ide`, `Oota aadmele maathre`)
- **Tier 4: Local Legend & Culture (Upper-Intermediate)**:
  - Ep 4.1: *Sandalwood & Cinema Debate* (`Sakkath`, `Chindi`, `Pakka mass`)
  - Ep 4.2: *Chinnaswamy Cricket Roar* (RCB chants: `Ee Sala Cup Namde!`, `Sixer haaku!`)
  - Ep 4.3: *Malleswaram Flower Market with Kamalamma Ajji* (Family terms: `Appa`, `Amma`, `Ajji`, `Thatha`)
- **Tier 5: Script, Media & Literature (Advanced)**:
  - Ep 5.1: *BMTC Bus Board Sprint* (Decoding destination boards under time pressure)
  - Ep 5.2: *Prajavani Newspaper Headline Decoder* (Formal literary syntax vs spoken Kannada)
  - Ep 5.3: *Kannada Gaadegalu (Ancient Proverbs)* (`Kai kesaraadhare baayi mosaru`)

### 4. 🎮 Chai Break Arcade (Mini-Games Tab)
- **BMTC Bus Board Decoder**: Timed 10-second sprint to match destination boards before the red bus departs.
- **Meme & Slang Match**: Match relatable Bengaluru situations to the right Kannada punchline.
- **Shared Vocabulary Vault**: 25+ Cognate flashcards for Hindi speakers with audio.

### 5. 📚 Survival Phrasebook (35+ Phrases across 7 Categories)
- Auto & Travel, Food & Darshini, Housekeeping & Maid, Shopping & Kirana, Polite & Daily, Street Slang, Numbers & Time.

### 6. 🏆 Bengaluru Passport & Gamification
- 5 Ranks: *Kannad Gothilla Rookie* &rarr; *Filter Coffee Regular* &rarr; *Silk Board Survivor* &rarr; *Malleswaram Ajji Approved* &rarr; *Namma Bengaluru Legend*.
- Daily Streak Flame, Adjust Maadi Lifeline Tokens, and Secret Cheat Codes bookmarking.

---

## 🚀 Quick Start & Build

```bash
# Navigate to the project directory
cd edxkannada

# Run local development server
npm run dev

# Compile production bundle
npm run build
```

Production bundle is located in `dist/` and compressed in `dist.zip` (`118 KB`).
