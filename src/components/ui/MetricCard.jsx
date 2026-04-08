export default function MetricCard({ label, value, icon: Icon, color = 'brand', trend }) {
  const colorMap = {
    brand: { bg: 'bg-brand-50', icon: 'text-brand', ring: 'ring-brand/10' },
    amber: { bg: 'bg-amber-50', icon: 'text-amber-600', ring: 'ring-amber-500/10' },
    emerald: { bg: 'bg-emerald-50', icon: 'text-emerald-600', ring: 'ring-emerald-500/10' },
    purple: { bg: 'bg-purple-50', icon: 'text-purple-600', ring: 'ring-purple-500/10' },
    red: { bg: 'bg-red-50', icon: 'text-red-600', ring: 'ring-red-500/10' },
  };

  const c = colorMap[color] || colorMap.brand;

  return (
    <div className="bg-white border border-surface-200 rounded-xl p-5 animate-slide-up">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-surface-500 mb-1">{label}</p>
          <p className="text-3xl font-bold text-surface-900 tracking-tight">{value}</p>
          {trend && (
            <p className="text-xs font-medium text-emerald-600 mt-1.5">{trend}</p>
          )}
        </div>
        <div className={`p-2.5 rounded-xl ${c.bg} ring-1 ${c.ring}`}>
          <Icon className={`w-5 h-5 ${c.icon}`} />
        </div>
      </div>
    </div>
  );
}
