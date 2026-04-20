import type { Workout } from "../Interfaces/workout";
import { WorkoutCard } from "./WorkoutCard";

interface WorkoutListProps {
  workouts: Workout[];
  onDelete: (workoutId: number) => void;
  onEdit: (workout: Workout) => void;
}

export function WorkoutList({ workouts, onDelete, onEdit }: WorkoutListProps) {
  if (workouts.length === 0) {
    return (
      <div className="empty-state">
        <svg aria-hidden="true" viewBox="0 0 80 80">
          <path d="M17 45h46" />
          <path d="M24 32v26" />
          <path d="M56 32v26" />
          <path d="M12 38v14" />
          <path d="M68 38v14" />
        </svg>
        <h3>Henüz antrenman yok</h3>
        <p>İlk kaydınızı formdan ekleyebilirsiniz.</p>
      </div>
    );
  }

  return (
    <div className="workout-list">
      {workouts.map((workout) => (
        <WorkoutCard
          key={workout.id}
          workout={workout}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </div>
  );
}
