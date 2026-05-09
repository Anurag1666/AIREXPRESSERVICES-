const colorMap = {
  Pending: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200',
  'Picked Up': 'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-200',
  'In Transit': 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-200',
  'Out For Delivery': 'bg-orange-100 text-orange-800 dark:bg-orange-950 dark:text-orange-200',
  Delivered: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200',
}

const StatusBadge = ({ status }) => <span className={`rounded-full px-3 py-1 text-xs font-bold ${colorMap[status] || colorMap.Pending}`}>{status}</span>

export default StatusBadge
