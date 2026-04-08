import tenants from '../../data/tenants';
import useStore from '../../store/useStore';

export default function TenantBarChart() {
  const tickets = useStore((state) => state.tickets);

  const data = tenants.map((tenant) => {
    const count = tickets.filter((t) => t.tenantId === tenant.id).length;
    return { ...tenant, count };
  });

  const maxCount = Math.max(...data.map((d) => d.count), 1);

  return (
    <div className="bg-white border border-surface-200 rounded-xl p-5 animate-slide-up">
      <h3 className="text-sm font-semibold text-surface-700 mb-4">Tickets by Tenant</h3>
      <div className="space-y-3">
        {data.map((item) => (
          <div key={item.id} className="flex items-center gap-3">
            <div className="w-28 text-xs font-medium text-surface-600 truncate shrink-0">
              {item.name}
            </div>
            <div className="flex-1 h-7 bg-surface-100 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-700 ease-out flex items-center justify-end pr-2"
                style={{
                  width: `${Math.max((item.count / maxCount) * 100, 8)}%`,
                  backgroundColor: item.color,
                }}
              >
                <span className="text-[10px] font-bold text-white">{item.count}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
