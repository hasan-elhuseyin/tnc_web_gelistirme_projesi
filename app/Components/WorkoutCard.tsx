import type { Workout } from "../Interfaces/workout";

interface WorkoutCardProps {
  workout: Workout;
  onDelete: (workoutId: number) => void;
  onEdit: (workout: Workout) => void;
}

export function WorkoutCard({ workout, onDelete, onEdit }: WorkoutCardProps) {
  const handleDelete = () => {
    const shouldDelete = confirm(`"${workout.title}" kaydını silmek istiyor musunuz?`);

    if (shouldDelete) {
      onDelete(workout.id);
    }
  };

  return (
    <article className="workout-card">
      <div className="workout-main">
        <div>
          <span className="category-chip">{workout.category}</span>
          <h3>{workout.title}</h3>
        </div>
        <span className={workout.completed ? "status-chip done" : "status-chip planned"}>
          {workout.completed ? "Tamamlandı" : "Planlandı"}
        </span>
      </div>

      <dl className="workout-details">
        <div>
          <dt>Tarih</dt>
          <dd>{workout.date}</dd>
        </div>
        <div>
          <dt>Süre</dt>
          <dd>{workout.duration} dk</dd>
        </div>
        <div>
          <dt>Kalori</dt>
          <dd>{workout.calories}</dd>
        </div>
      </dl>

      {workout.note && <p className="workout-note">{workout.note}</p>}

      <div className="card-actions">
        <button type="button" className="btn btn-secondary" onClick={() => onEdit(workout)}>
          Düzenle
        </button>
        <button type="button" className="btn btn-danger" onClick={handleDelete}>
          Sil
        </button>
      </div>
    </article>
  );
}
