# Bilgi Çarkı

Yazılım ve yapay zeka odaklı Türkçe harf çarkı bilgi yarışması MVP’si. Expo (TypeScript) + Expo Router.

## Özellikler

- Kategoriler: Python, Makine Öğrenmesi, Derin Öğrenme, Yapay Zeka, Mega Tur
- 26 harflik Türkçe alfabe çarkı (pending / active / correct / wrong / passed)
- 150 saniye süre, Pas sonrası tur sonu tekrar
- Türkçe duyarlı cevap eşleştirme (`tr-TR`, İ/i, I/ı, alternatifler)
- Kategori bazlı yüksek skorlar (AsyncStorage)
- Reklam / IAP yok

## Kurulum

```bash
npm install
npx expo start
```

Ardından Expo Go ile QR kodu okutun veya:

```bash
npx expo start --web
npx expo start --android
npx expo start --ios
```

## Typecheck

```bash
npm run typecheck
```

## Klasörler

- `app/` — Expo Router ekran girişleri
- `src/types/` — veri modelleri
- `src/data/` — kategori soru setleri
- `src/utils/` — `answerMatcher`, oyun motoru, skorlar
- `src/components/` — harf çarkı, süre, cevap girişi, kategori kartları
- `src/screens/` — Home, Game, Results
