const Skeleton = ({ rows = 3 }) => (
  <div className="space-y-3">
    {Array.from({ length: rows }).map((_, index) => (
      <div key={index} className="h-16 animate-pulse rounded-lg bg-slate-200 dark:bg-slate-800" />
    ))}
  </div>
)

export default Skeleton
