# Portofolio Emanuel Thomas

Website portofolio pribadi yang dibuat dengan React dan Vite. Menampilkan profil, keahlian, proyek, sertifikat, dan formulir kontak.

## Menjalankan secara lokal

Persyaratan: Node.js 22 atau lebih baru.

```bash
npm install
npm run dev
```

## Pemeriksaan

```bash
npm run lint
npm run build
```

## Deployment GitHub Pages

Repository ini disiapkan untuk deployment otomatis melalui GitHub Actions pada repository bernama `portfolio-thomas`.

1. Unggah branch `main` ke repository GitHub publik bernama `portfolio-thomas`.
2. Buka **Settings → Pages** pada repository.
3. Pada **Build and deployment**, pilih **GitHub Actions**.
4. Setiap push ke `main` akan membangun dan menerbitkan website.

Setelah deployment berhasil, alamat situs akan berbentuk `https://<nama-akun>.github.io/portfolio-thomas/`.
