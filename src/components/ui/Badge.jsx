const statusColors = {
  Open: 'bg-blue-50 text-blue-700 ring-blue-600/20',
  'In progress': 'bg-amber-50 text-amber-700 ring-amber-600/20',
  Resolved: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
  Closed: 'bg-surface-100 text-surface-500 ring-surface-400/20',
};

const priorityColors = {
  Urgent: 'bg-red-500',
  Medium: 'bg-amber-400',
  Low: 'bg-emerald-400',
};

const planColors = {
  Starter: 'bg-surface-100 text-surface-600',
  Pro: 'bg-brand-50 text-brand',
  Enterprise: 'bg-purple-50 text-purple-700',
};

export function StatusBadge({ status }) {
  return (
    <span className={`badge ring-1 ring-inset ${statusColors[status] || 'bg-surface-100 text-surface-600'}`}>
      {status}
    </span>
  );
}

export function PriorityBadge({ priority }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-surface-600">
      <span className={`w-2 h-2 rounded-full ${priorityColors[priority] || 'bg-surface-300'}`} />
      {priority}
    </span>
  );
}

export function PlanBadge({ plan }) {
  return (
    <span className={`badge ${planColors[plan] || 'bg-surface-100 text-surface-600'}`}>
      {plan}
    </span>
  );
}

export default function Badge({ children, variant = 'default', className = '' }) {
  const variants = {
    default: 'bg-surface-100 text-surface-600',
    brand: 'bg-brand-50 text-brand',
    success: 'bg-emerald-50 text-emerald-700',
    warning: 'bg-amber-50 text-amber-700',
    danger: 'bg-red-50 text-red-700',
  };

  return (
    <span className={`badge ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
}
