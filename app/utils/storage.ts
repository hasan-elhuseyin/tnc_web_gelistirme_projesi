import type { Workout } from "../Interfaces/workout";

const STORAGE_KEY = "fitness-workouts-data";

const sampleWorkouts: Workout[] = [
  {
    id: 1,
    title: "Sabah yürüyüşü",
    category: "Kardiyo",
    duration: 30,
    calories: 180,
    date: "2026-04-20",
    note: "Orta tempo ile tamamlandı.",
    completed: true,
  },
  {
    id: 2,
    title: "Üst vücut çalışması",
    category: "Kuvvet",
    duration: 45,
    calories: 260,
    date: "2026-04-21",
    note: "Şınav, row ve plank setleri.",
    completed: false,
  },
];

// Sayfa ilk açıldığında örnek kayıtlar kullanıcıya boş olmayan bir ekran gösterir.
export function getInitialWorkouts(): Workout[] {
  return sampleWorkouts;
}

// LocalStorage sadece tarayıcı tarafında çalıştığı için önce window kontrolü yapılır.
export function getStoredWorkouts(): Workout[] {
  if (typeof window === "undefined") return [];

  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error("LocalStorage okuma hatası:", error);
    return [];
  }
}

// Her ekleme, güncelleme ve silme işleminden sonra liste kaydedilir.
export function saveWorkoutsToStorage(workouts: Workout[]): void {
  if (typeof window === "undefined") return;

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(workouts));
  } catch (error) {
    console.error("LocalStorage yazma hatası:", error);
  }
}

// Yeni kayıt için listedeki en büyük id değerinin bir fazlası kullanılır.
export function generateWorkoutId(workouts: Workout[]): number {
  if (workouts.length === 0) return 1;
  return Math.max(...workouts.map((workout) => workout.id)) + 1;
}
