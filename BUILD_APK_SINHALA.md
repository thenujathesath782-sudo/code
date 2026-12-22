# CodeSinhalen Android APK එක සාදාගෙන Download කරන හැටි

**CodeSinhalen** ඇප් එක 100% offline වැඩ කරන සම්පූර්ණ Android `.apk` app එකක් ලෙස හදාගන්න මේ පියවර අනුගමනය කරන්න.

## ක්‍රමය 1: Android Studio නැතිව කෙළින්ම APK එක Download කරගන්න (GitHub Actions)

මේ project එකේ දැනටමත් `capacitor.config.json` සහ `.github/workflows/build-android-apk.yml` සකසා තිබේ.

1. මේ project එක ඔබේ **GitHub** account එකට push කරන්න (AI Studio හි ඉහළ ඇති **GitHub** option එක හරහා ලේසියෙන්ම කරන්න පුළුවන්).
2. GitHub repo එක විවෘත කර **Actions** tab එකට යන්න.
3. **"Build CodeSinhalen Android APK"** workflow එක auto run වෙනවා පෙනේවි (නැත්නම් **Run workflow** ඔබන්න).
4. විනාඩි 2–3 කින් Build එක කොළ පාට (✅) වූ පසු, එය මත click කර පහළ **Artifacts** කොටසේ ඇති **`CodeSinhalen-Android-APK`** click කර download කරගන්න.
5. Download වුණු `.zip` එක extract කරලා ඇතුළේ තියෙන **`CodeSinhalen.apk`** file එක ඔබේ Android දුරකථනයට දාලා **Install** කරගන්න!

## ක්‍රමය 2: ඔබේ Computer එකෙන්ම Build කරන්න (Capacitor + Android Studio)

ඔබේ PC එකේ **Node.js** සහ **Android Studio** තියෙනවා නම්:

```bash
npm install --legacy-peer-deps
npm run build
npm install --no-save --legacy-peer-deps @capacitor/core@6 @capacitor/cli@6 @capacitor/android@6
npx cap add android
npx cap sync android
npx cap open android
```

Android Studio විවෘත වුණාම:
**Build → Build Bundle(s) / APK(s) → Build APK(s)** click කරන්න.
`android/app/build/outputs/apk/debug/app-debug.apk` තැනින් APK එක ලැබේවි.
