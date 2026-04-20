# Fitness Takip Uygulamasi

Remix, React ve TypeScript ile hazirlanmis basit bir fitness CRUD projesi. Uygulama antrenman ekleme, listeleme, guncelleme ve silme islemlerini LocalStorage uzerinden yapar.

## Ozellikler

- Antrenman ekleme
- Antrenman listeleme
- Antrenman guncelleme
- Antrenman silme
- LocalStorage ile kayitlari saklama
- Pure CSS ile responsive arayuz
- Netlify uzerinde yayinlanabilir Remix SPA kurulumu

## Kurulum

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Netlify Deploy

1. Projeyi GitHub hesabinizda public bir repoya yukleyin.
2. Netlify uzerinde "New site from Git" secenegini kullanin.
3. Build komutu olarak `npm run build` yazin.
4. Publish dizini olarak `build/client` yazin.

## Proje Yapisi

```text
app/
├── Components/
│   ├── StatsPanel.tsx
│   ├── WorkoutCard.tsx
│   ├── WorkoutForm.tsx
│   └── WorkoutList.tsx
├── Interfaces/
│   └── workout.ts
├── Pages/
│   └── HomePage.tsx
├── hooks/
│   └── useWorkouts.ts
├── routes/
│   └── _index.tsx
├── styles/
│   └── global.css
├── utils/
│   └── storage.ts
└── root.tsx
```

## Ekran Goruntusu

Ekran goruntusu dosyasi `screenshots/fitness-app.png` yolunda yer alir.

![Fitness takip uygulamasi ekran goruntusu](screenshots/fitness-app.png)
