# Jurnal Kandang Tarai Efarm (versi Supabase)

Isi folder:
- `index.html`: aplikasi (satu file).
- `supabase-setup.sql`: tabel dan aturan akses, dijalankan sekali di Supabase.

Langkah singkat:
1. Buat proyek di supabase.com, lalu jalankan `supabase-setup.sql` di SQL Editor.
2. Authentication > Sign In / Providers > Email: matikan pendaftaran sendiri (Allow new users to sign up), lalu daftarkan akun staf lewat Authentication > Users > Add user.
3. Salin Project URL dan anon public key (Project Settings > API) ke bagian atas `index.html`.
4. Unggah `index.html` ke GitHub, lalu deploy ke GitHub Pages atau Vercel.
