import { useEffect, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import type { Workout, WorkoutCategory, WorkoutFormData } from "../Interfaces/workout";

interface WorkoutFormProps {
  editingWorkout: Workout | null;
  onCancelEdit: () => void;
  onSubmit: (formData: WorkoutFormData) => void;
}

const categories: WorkoutCategory[] = ["Kardiyo", "Kuvvet", "Esneme", "Mobilite"];

function getToday(): string {
  return new Date().toISOString().slice(0, 10);
}

function createEmptyFormData(): WorkoutFormData {
  return {
    title: "",
    category: "Kardiyo",
    duration: 30,
    calories: 150,
    date: getToday(),
    note: "",
    completed: false,
  };
}

function workoutToFormData(workout: Workout): WorkoutFormData {
  return {
    title: workout.title,
    category: workout.category,
    duration: workout.duration,
    calories: workout.calories,
    date: workout.date,
    note: workout.note,
    completed: workout.completed,
  };
}

export function WorkoutForm({ editingWorkout, onCancelEdit, onSubmit }: WorkoutFormProps) {
  const [formData, setFormData] = useState<WorkoutFormData>(createEmptyFormData);

  // Düzenleme seçildiğinde form, seçilen antrenmanın bilgileriyle doldurulur.
  useEffect(() => {
    if (editingWorkout) {
      setFormData(workoutToFormData(editingWorkout));
      return;
    }

    setFormData(createEmptyFormData());
  }, [editingWorkout]);

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    const { name, type, value } = event.target;

    if (type === "checkbox") {
      const checked = (event.target as HTMLInputElement).checked;
      setFormData((currentData) => ({ ...currentData, [name]: checked }));
      return;
    }

    if (name === "duration" || name === "calories") {
      setFormData((currentData) => ({ ...currentData, [name]: Number(value) }));
      return;
    }

    setFormData((currentData) => ({ ...currentData, [name]: value }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!formData.title.trim()) {
      alert("Antrenman adı zorunludur.");
      return;
    }

    if (formData.duration <= 0) {
      alert("Süre 0'dan büyük olmalıdır.");
      return;
    }

    onSubmit(formData);
    setFormData(createEmptyFormData());
  };

  return (
    <section className="form-panel">
      <div className="section-heading">
        <p className="eyebrow">{editingWorkout ? "Güncelleme" : "Yeni kayıt"}</p>
        <h2>{editingWorkout ? "Antrenmanı Düzenle" : "Antrenman Ekle"}</h2>
      </div>

      <form onSubmit={handleSubmit} className="workout-form">
        <div className="form-group">
          <label htmlFor="title">Antrenman Adı</label>
          <input
            id="title"
            name="title"
            type="text"
            value={formData.title}
            onChange={handleChange}
            placeholder="Örn: Sabah koşusu"
            required
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="category">Kategori</label>
            <select id="category" name="category" value={formData.category} onChange={handleChange}>
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="date">Tarih</label>
            <input
              id="date"
              name="date"
              type="date"
              value={formData.date}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="duration">Süre (dk)</label>
            <input
              id="duration"
              name="duration"
              type="number"
              min="1"
              value={formData.duration}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="calories">Kalori</label>
            <input
              id="calories"
              name="calories"
              type="number"
              min="0"
              value={formData.calories}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="note">Not</label>
          <textarea
            id="note"
            name="note"
            value={formData.note}
            onChange={handleChange}
            placeholder="Kısa bir açıklama yazabilirsiniz."
            rows={3}
          />
        </div>

        <label className="checkbox-row">
          <input
            type="checkbox"
            name="completed"
            checked={formData.completed}
            onChange={handleChange}
          />
          Tamamlandı
        </label>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            {editingWorkout ? "Güncelle" : "Ekle"}
          </button>
          {editingWorkout && (
            <button type="button" className="btn btn-ghost" onClick={onCancelEdit}>
              Vazgeç
            </button>
          )}
        </div>
      </form>
    </section>
  );
}
