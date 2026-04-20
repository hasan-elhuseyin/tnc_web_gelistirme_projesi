interface StatsPanelProps {
  stats: {
    totalWorkouts: number;
    completedWorkouts: number;
    totalMinutes: number;
    totalCalories: number;
  };
}

export function StatsPanel({ stats }: StatsPanelProps) {
  return (
    <section className="stats-grid" aria-label="Antrenman özeti">
      <div className="stat-card">
        <span className="stat-label">Toplam Kayıt</span>
        <strong>{stats.totalWorkouts}</strong>
      </div>
      <div className="stat-card">
        <span className="stat-label">Tamamlanan</span>
        <strong>{stats.completedWorkouts}</strong>
      </div>
      <div className="stat-card">
        <span className="stat-label">Süre</span>
        <strong>{stats.totalMinutes} dk</strong>
      </div>
      <div className="stat-card highlight">
        <span className="stat-label">Kalori</span>
        <strong>{stats.totalCalories}</strong>
      </div>
    </section>
  );
}
