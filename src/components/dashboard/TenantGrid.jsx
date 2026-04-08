import tenants from '../../data/tenants';
import useStore from '../../store/useStore';
import { PlanBadge } from '../ui/Badge';

export default function TenantGrid() {
  const setTenantFilter = useStore((state) => state.setTenantFilter);
  const activeTenantFilter = useStore((state) => state.activeTenantFilter);
  const tickets = useStore((state) => state.tickets);

  return (
    <div className="animate-slide-up">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-surface-700">Tenants</h3>
        {activeTenantFilter !== 'all' && (
          <button
            onClick={() => setTenantFilter('all')}
            className="text-xs font-medium text-brand hover:text-brand-dark transition-colors"
          >
            Clear filter
          </button>
        )}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {tenants.map((tenant) => {
          const count = tickets.filter((t) => t.tenantId === tenant.id).length;
          const isActive = activeTenantFilter === tenant.id;
          return (
            <div
              key={tenant.id}
              onClick={() => setTenantFilter(isActive ? 'all' : tenant.id)}
              className={`card-hover cursor-pointer bg-white border rounded-xl p-4 transition-all duration-200 ${
                isActive
                  ? 'border-brand ring-2 ring-brand/10'
                  : 'border-surface-200 hover:border-surface-300'
              }`}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2.5">
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center text-white font-bold text-sm"
                    style={{ backgroundColor: tenant.color }}
                  >
                    {tenant.name[0]}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-surface-800">{tenant.name}</p>
                    <p className="text-xs text-surface-400">{tenant.slug}</p>
                  </div>
                </div>
                <PlanBadge plan={tenant.plan} />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-surface-400">{count} tickets</span>
                <span className="text-xs text-surface-400">{tenant.agentIds.length} agents</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
