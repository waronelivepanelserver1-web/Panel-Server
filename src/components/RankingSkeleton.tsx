export function RankingSkeleton() {
  return (
    <div className="ranking-skeleton" aria-busy="true">
      {Array.from({ length: 5 }, (_, index) => (
        <div key={index} className="ranking-skeleton-row" />
      ))}
    </div>
  );
}
