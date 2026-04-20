import { useState } from "react";
import { StatsPanel } from "../Components/StatsPanel";
import { WorkoutForm } from "../Components/WorkoutForm";
import { WorkoutList } from "../Components/WorkoutList";
import { useWorkouts } from "../hooks/useWorkouts";
import type { Workout, WorkoutFormData } from "../Interfaces/workout";

export function HomePage() {
  const { workouts, stats, addWorkout, updateWorkout, deleteWorkout } = useWorkouts();
  const [editingWorkout, setEditingWorkout] = useState<Workout | null>(null);

  const handleSubmit = (formData: WorkoutFormData) => {
    if (editingWorkout) {
      updateWorkout(editingWorkout.id, formData);
      setEditingWorkout(null);
      return;
    }

    addWorkout(formData);
  };

  const handleDelete = (workoutId: number) => {
    deleteWorkout(workoutId);

    if (editingWorkout?.id === workoutId) {
      setEditingWorkout(null);
    }
  };

  return (
    <div className="app-shell">
      <header className="app-header">
        <div>
          <p className="eyebrow">Fitness CRUD Projesi</p>
          <h1>Fitness Takip Uygulaması</h1>
          <p>Haftalık egzersizlerini sade bir ekranda takip et.</p>
        </div>
      </header>

      <StatsPanel stats={stats} />

      <main className="content-grid">
        <WorkoutForm
          editingWorkout={editingWorkout}
          onCancelEdit={() => setEditingWorkout(null)}
          onSubmit={handleSubmit}
        />

        <section className="list-panel">
          <div className="section-heading list-heading">
            <div>
              <p className="eyebrow">Listeleme</p>
              <h2>Antrenman Listesi</h2>
            </div>
            <span className="record-count">{workouts.length} kayıt</span>
          </div>

          <WorkoutList
            workouts={workouts}
            onDelete={handleDelete}
            onEdit={setEditingWorkout}
          />
        </section>
      </main>
    </div>
  );
}
