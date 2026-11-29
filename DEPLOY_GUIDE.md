# Panduan Deploy Moss Café — 100% Gratis (Vercel + Firebase)

Arsitektur ini dirancang **100% Gratis (Rp 0, tanpa kartu kredit)**:
- **Frontend**: **Vercel Hobby Plan** (gratis, HTTPS otomatis, CDN cepat, tanpa perlu build/Node.js).
- **Backend**: **Firebase Spark Plan** (gratis selamanya — 1 GiB Firestore, 50.000 baca/hari, 20.000 tulis/hari, Firebase Auth gratis).
  > *Kenapa tanpa Cloud Functions?* Karena Firebase Cloud Functions mewajibkan paket Blaze (kartu kredit). Dengan **Cloud Firestore + Firebase Auth + Firestore Security Rules**, seluruh backend reservasi & menu berjalan penuh di paket gratis Spark!

---

## Bagian 1: Setup Backend Firebase (Gratis / Spark Plan)

1. Buka [Firebase Console](https://console.firebase.google.com) lalu klik **Create a project** (misal: `moss-cafe-web`). Pastikan tetap di paket **Spark (Free)**.
2. **Aktifkan Cloud Firestore**:
   - Di sidebar kiri, pilih **Build → Firestore Database** → klik **Create database**.
   - Pilih lokasi terdekat (misal: `asia-southeast2` Jakarta atau `asia-southeast1` Singapore).
   - Pilih **Start in production mode**, lalu klik **Enable**.
3. **Pasang Security Rules**:
   - Masuk ke tab **Rules** di Firestore Database.
   - Salin seluruh isi file `firestore.rules` dari proyek ini, tempel ke editor Rules, lalu klik **Publish**.
4. **Aktifkan Firebase Authentication (untuk halaman Admin)**:
   - Di sidebar kiri, pilih **Build → Authentication** → **Get started**.
   - Aktifkan provider **Email/Password** → **Save**.
   - Masuk ke tab **Users** → klik **Add user** → buat email & password admin Anda (misal `admin@mosscafe.id`).
5. **Ambil Konfigurasi Web App**:
   - Klik ikon gerigi (⚙️) **Project Settings** → scroll ke **Your apps** → klik ikon Web (`</>`).
   - Beri nama app (misal `Moss Cafe Web`), **tidak perlu** centang Firebase Hosting, klik **Register app**.
   - Salin nilai `apiKey`, `authDomain`, `projectId`, `storageBucket`, `messagingSenderId`, dan `appId` ke dalam file **`firebase-config.js`** di folder proyek ini.

---

## Bagian 2: Deploy Frontend ke Vercel (Gratis / Hobby Plan)

Karena proyek ini statis murni (*zero-build*), Anda tidak perlu menginstal Node.js. Cukup gunakan **GitHub + Vercel**:

1. Buat repository baru di [GitHub](https://github.com/new) (misal: `moss-cafe`).
2. Push folder proyek `e:\web design kopishop` ke GitHub lewat terminal:
   ```powershell
   cd "e:\web design kopishop"
   git init
   git add .
   git commit -m "Initial Moss Cafe website with Firebase backend"
   git branch -M main
   git remote add origin https://github.com/USERNAME_ANDA/moss-cafe.git
   git push -u origin main
   ```
3. Buka [Vercel](https://vercel.com), login dengan akun GitHub (pilih paket **Hobby — Free**).
4. Klik **Add New → Project** → pilih repository `moss-cafe` → biarkan **Framework Preset: Other** (tidak perlu isi Build Command) → klik **Deploy**.
5. Dalam ±20 detik website Anda langsung live di `https://moss-cafe-xxxx.vercel.app`!
   - Halaman pengunjung: `https://moss-cafe-xxxx.vercel.app/`
   - Halaman Admin (kelola reservasi & menu): `https://moss-cafe-xxxx.vercel.app/admin`

### Catatan Tambahan Keamanan Firebase
Setelah mendapat domain Vercel (`moss-cafe-xxxx.vercel.app`), buka **Firebase Console → Authentication → Settings → Authorized domains** lalu tambahkan domain Vercel Anda agar login admin berjalan lancar.

