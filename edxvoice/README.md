# EdxVoice Studio — Zero-API-Key Text-to-Speech & Neural AI Web Application

A complete, production-ready, zero-API-key Text-to-Speech (TTS) web application built with **React**, **Vite**, **Tailwind CSS**, and **Kokoro-82M ONNX WebAssembly**. Configured to build cleanly into a self-contained static HTML/JS/CSS artifact ready for deployment on **`voice.edxpro.in`** (or Netlify, Vercel, Cloudflare Pages, GitHub Pages, and shared hosting).

---

## 🚀 Key Features

### 1. Dual Zero-API-Key Hybrid Architecture
- **Engine A: Instant Multi-Language (Web Speech API)**
  - **0 KB download, zero wait time** across 30+ native operating system languages (English, Hindi, Spanish, French, German, Japanese, Chinese, Arabic, Russian, Portuguese, etc.).
  - Automatic language and voice discovery via `window.speechSynthesis.getVoices()` with full `onvoiceschanged` lifecycle handling.
  - Emotion-to-prosody mapping (`pitch` and `rate` multipliers) for `neutral`, `excited`, `calm`, `sad`, `angry`, and `whisper`.

- **Engine B: HD Neural Studio (Kokoro-82M in a Web Worker)**
  - Dedicated background Web Worker (`src/workers/ttsWorker.js`) so speech synthesis never locks or freezes the UI thread.
  - Lazy-loads and caches `KokoroTTS.from_pretrained('onnx-community/Kokoro-82M-ONNX', { dtype: 'q8' })` on-demand with real-time download and compilation progress.
  - High-definition 24,000 Hz 16-bit linear PCM audio with programmatic silence buffers for natural pauses.
  - One-click `.wav` master audio file export and download.
  - Curated character voices across American & British accents (Heart, Bella, Sarah, Michael, Adam, Emma, George, etc.).

### 2. Inline Script Parser & Quick-Insert Toolbar
- Supports inline script tags anywhere in the text:
  - **Pauses**: `[pause:0.5s]`, `[pause:1s]`, `[pause:2s]`, `[pause:500ms]`
  - **Emotions**: `[emotion:excited]`, `[emotion:calm]`, `[emotion:sad]`, `[emotion:angry]`, `[emotion:whisper]`
  - **Speed**: `[speed:1.2x]`, `[speed:0.8x]`
- Quick-insert tag buttons insert tags directly at cursor position in the script editor.
- Collapsible **Script Inspector** visualizing how the script is partitioned into speech utterances and pause buffers.
- Pre-loaded sample scripts (Product Tour, Podcast Intro, Cinematic Storytelling, Mindful Breathing, Polyglot Greeting).

---

## 🛠️ Tech Stack & Build Details

- **Framework**: React 18 + Vite 5
- **Styling**: Tailwind CSS 3
- **Icons**: Lucide React
- **Neural TTS**: Kokoro-js (`onnx-community/Kokoro-82M-ONNX` via ONNX Runtime Web WASM)
- **Audio Processing**: Custom 16-bit Linear PCM WAV encoder (`src/utils/audioEncoder.js`)
- **Worker Bundler**: Vite ES Module Worker (`worker: { format: 'es' }`)
- **Relative Path Routing**: `base: './'` for universal static hosting

---

## 📦 Build & Deployment

To build the static distribution:

```bash
npm run build
```

This generates:
- `dist/index.html` (relative asset references)
- `dist/_redirects` (Netlify SPA routing rules)
- `dist/assets/ttsWorker-*.js` (compiled Web Worker)
- `dist/assets/*.wasm` (ONNX Runtime WebAssembly binaries)
- `dist/assets/*.js` and `dist/assets/*.css`

A pre-packaged archive **`dist.zip`** is ready for 1-click deployment to **`voice.edxpro.in`**.
