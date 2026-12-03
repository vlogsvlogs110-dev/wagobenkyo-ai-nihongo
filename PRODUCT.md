# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Static HTML/CSS/JS in a standalone `landing/` directory at the project root (self-contained for direct local serving, GitHub Pages, Netlify, or static hosting).

## Users

Vietnamese learners of Japanese (JLPT N5 to N1) on Android devices who want a complete, offline-capable study companion—especially learners preparing for JLPT exams, practicing daily conversation for konbini/baito/travel, or drilling Kanji without relying on constant internet access or paid API quotas.

## Product Purpose

A dedicated product landing and APK distribution page for **WagoBenkyo / Nguyen Van Trung — AI Nihongo Master (v1.0.1+2)** that clearly introduces the app's offline AI Sensei, structured N5–N1 roadmap, timed JLPT mock exams, Kanji Flash Match mini-game, and VIP features, and gives Android visitors a fast, trustworthy, one-tap download of `NguyenVanTrung-ST6.apk` (~232 MB) with clear Android sideloading guidance.

## Positioning

100% On-Device Local AI Sensei + full N5–N1 JLPT curriculum in a single offline Android APK—no API key, no internet dependency, and no recurring cloud latency for core conversation, grammar breakdown, and Japanese TTS pronunciation.

## Operating Context

Visitors arrive on mobile Android browsers or desktop browsers to evaluate the app and download the APK directly (`NguyenVanTrung-ST6.apk`). Because Android APK sideloading requires enabling "Install unknown apps" / "Cài đặt ứng dụng không rõ nguồn gốc", the page must make file size, version (`v1.0.1`), Android compatibility, and installation steps transparent and reassuring.

## Capabilities and Constraints

- **Direct APK Download**: Primary CTA downloads `NguyenVanTrung-ST6.apk` (232 MB, Android Release APK, version `1.0.1+2`).
- **Core App Features (from README.md & pubspec.yaml)**:
  1. **Trung Sensei AI (Local On-Device Bot)**: 100% offline, real-world scenarios (Kombini, Baito interview, Tokyo directions), particle & verb conjugation breakdown (`は/が`, `に/で`, `て/ない/た`), Tokyo Japanese TTS (`flutter_tts`).
  2. **Lộ Trình Học N5 → N1 (Roadmap)**: Vocabulary (Goi with Kanji, Furigana, Romaji, Vietnamese meaning), Grammar (Bunpou), 3D Kanji Flashcards (Sino-Vietnamese, Onyomi, Kunyomi), 50-character Gojūon chart (Hiragana & Katakana).
  3. **Luyện Thi Thử JLPT Bấm Giờ (Mock Exams)**: Standard JLPT format, real-time countdown timer, auto-grading (合格 Goukaku / 不合格 Fugoukaku), full answer review with explanations.
  4. **Mini Game Phản Xạ: Kanji Flash Match**: 6-second speed challenge, Combo Multiplier (`x2`, `x3`, `x4`), High Score & EXP rewards.
  5. **Gói VIP (Nguyen Van Trung VIP Club)**: Unlocks N3–N1 premium materials, Japanese workplace culture, unlimited Trung Sensei AI Q&A, VIP Gold badge, 1-tap trial activation/cancellation.
- **Language**: Vietnamese primary copy with authentic Japanese terms (`日本語`, `合格`, `語彙`, `文法`, `五十音`).
- **Constraints**: Do not fabricate user reviews, download counts, or app store ratings.

## Brand Commitments

- **App Name**: Nguyen Van Trung — AI Nihongo Master (WagoBenkyo)
- **Existing Assets**:
  - App Logo: `assets/images/wagobenkyo_logo.png`
  - AI Sensei Avatar: `assets/images/ai_sensei_avatar.jpg`
  - Animated/Theme Asset: `assets/images/theme_hyuga.gif`
  - Release APK: `NguyenVanTrung-ST6.apk`

## Evidence on Hand

- `README.md` (feature list, architecture, Flutter 3.47+ & Dart 3.13+, `flutter_tts`, `shared_preferences`, GitHub Actions CI/CD)
- `pubspec.yaml` (version `1.0.1+2`, dependencies including `flutter_tts`, `speech_to_text`, `google_mlkit_*`, `sqflite`, `firebase_*`)
- `assets/images/wagobenkyo_logo.png`, `assets/images/ai_sensei_avatar.jpg`, `assets/images/theme_hyuga.gif`
- `NguyenVanTrung-ST6.apk` (232,336,593 bytes)

## Product Principles

1. **Clarity before hype**: Show the exact capabilities, offline mechanism, and APK specs (size, version, Android install steps) without inflated marketing claims.
2. **Immediate download confidence**: Make the APK download button unmistakable, trustworthy, and accessible from the first viewport and throughout the page.
3. **Japanese-Vietnamese craft**: Respect the bilingual learning context with clean typography that renders Vietnamese diacritics and Japanese Kanji/Kana legibly.

## Accessibility & Inclusion

- High contrast text and interactive controls across desktop and mobile Android viewports.
- Full keyboard navigation, clear focus states, semantic HTML landmarks, and `prefers-reduced-motion` support.
