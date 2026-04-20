import { useCallback, useEffect, useMemo, useState } from "react";
import type { Workout, WorkoutFormData } from "../Interfaces/workout";
import {
  generateWorkoutId,
  getInitialWorkouts,
  getStoredWorkouts,
  saveWorkoutsToStorage,
} from "../utils/storage";

interface WorkoutStats {
  totalWorkouts: number;
  completedWorkouts: number;
  totalMinutes: number;
  totalCalories: number;
}

interface UseWorkoutsReturn {
  workouts: Workout[];
  stats: WorkoutStats;
  addWorkout: (formData: WorkoutFormData) => void;
  updateWorkout: (workoutId: number, formData: WorkoutFormData) => void;
  deleteWorkout: (workoutId: number) => void;
}

export function useWorkouts(): UseWorkoutsReturn {
  const [workouts, setWorkouts] = useState<Workout[]>([]);

  // İlk yüklemede kayıtlı veri yoksa örnek kayıtlar eklenir.
  useEffect(() => {
    const storedWorkouts = getStoredWorkouts();

    if (storedWorkouts.length > 0) {
      setWorkouts(storedWorkouts);
      return;
    }

    const initialWorkouts = getInitialWorkouts();
    setWorkouts(initialWorkouts);
    saveWorkoutsToStorage(initialWorkouts);
  }, []);

  const addWorkout = useCallback((formData: WorkoutFormData) => {
    setWorkouts((currentWorkouts) => {
      const newWorkout: Workout = {
        id: generateWorkoutId(currentWorkouts),
        ...formData,
      };

      const updatedWorkouts = [newWorkout, ...currentWorkouts];
      saveWorkoutsToStorage(updatedWorkouts);
      return updatedWorkouts;
    });
  }, []);

  const updateWorkout = useCallback((workoutId: number, formData: WorkoutFormData) => {
    setWorkouts((currentWorkouts) => {
      const updatedWorkouts = currentWorkouts.map((workout) => {
        if (workout.id !== workoutId) return workout;
        return { ...workout, ...formData };
      });

      saveWorkoutsToStorage(updatedWorkouts);
      return updatedWorkouts;
    });
  }, []);

  const deleteWorkout = useCallback((workoutId: number) => {
    setWorkouts((currentWorkouts) => {
      const updatedWorkouts = currentWorkouts.filter((workout) => workout.id !== workoutId);
      saveWorkoutsToStorage(updatedWorkouts);
      return updatedWorkouts;
    });
  }, []);

  const stats = useMemo<WorkoutStats>(() => {
    return {
      totalWorkouts: workouts.length,
      completedWorkouts: workouts.filter((workout) => workout.completed).length,
      totalMinutes: workouts.reduce((total, workout) => total + workout.duration, 0),
      totalCalories: workouts.reduce((total, workout) => total + workout.calories, 0),
    };
  }, [workouts]);

  return {
    workouts,
    stats,
    addWorkout,
    updateWorkout,
    deleteWorkout,
  };
}
