// Uygulamada kullanılabilecek egzersiz kategorileri.
export type WorkoutCategory = "Kardiyo" | "Kuvvet" | "Esneme" | "Mobilite";

// LocalStorage içinde saklanan ana antrenman modeli.
export interface Workout {
  id: number;
  title: string;
  category: WorkoutCategory;
  duration: number;
  calories: number;
  date: string;
  note: string;
  completed: boolean;
}

// Formdan gelen veri tipi. Ekleme ve güncelleme işlemleri aynı formu kullanır.
export interface WorkoutFormData {
  title: string;
  category: WorkoutCategory;
  duration: number;
  calories: number;
  date: string;
  note: string;
  completed: boolean;
}
