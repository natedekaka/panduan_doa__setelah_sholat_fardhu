# Panduan Doa Setelah Sholat Fardhu

Aplikasi web dan mobile (Android) untuk panduan zikir dan doa setelah sholat fardhu.

## Fitur

*   **Zikir Berurutan:** Panduan langkah demi langkah (Istighfar -> Tasbih -> Tahmid -> Takbir -> Doa).
*   **Teks Arab:** Font Amiri yang jelas dan besar untuk kenyamanan membaca.
*   **Transliterasi & Terjemahan:** Opsi untuk menampilkan/menyembunyikan latin dan arti.
*   **Penghitung Otomatis:** Tap layar untuk menghitung (misal 33x Tasbih).
*   **Mode Gelap:** Dukungan tema gelap otomatis (mengikuti sistem).

## Teknologi

*   React + Vite
*   TypeScript
*   Tailwind CSS (v4)
*   Capacitor (untuk konversi ke Android APK)

## Cara Menjalankan (Development)

1.  Clone repositori ini.
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Jalankan server development:
    ```bash
    npm run dev
    ```

## Cara Build untuk Android (APK)

1.  Pastikan Anda memiliki Android SDK terinstall.
2.  Build aplikasi web:
    ```bash
    npm run build
    ```
3.  Sync ke folder Android:
    ```bash
    npx cap sync
    ```
4.  Build APK (Debug):
    ```bash
    cd android
    ./gradlew assembleDebug
    ```
5.  APK akan berada di: `android/app/build/outputs/apk/debug/app-debug.apk`

## Lisensi

MIT
