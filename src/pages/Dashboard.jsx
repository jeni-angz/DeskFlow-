import { useNavigate } from 'react-router-dom';
import useTickets from '../hooks/useTickets';
import useStore from '../store/useStore';
import tenants from '../data/tenants';
import MetricsRow from '../components/dashboard/MetricsRow';
import TenantBarChart from '../components/dashboard/TenantBarChart';
import TenantGrid from '../components/dashboard/TenantGrid';
import TicketTable from '../components/tickets/TicketTable';
import Select from '../components/ui/Select';

export default function Dashboard() {
  const { tickets } = useTickets();
  const activeTenantFilter = useStore((state) => state.activeTenantFilter);
  const setTenantFilter = useStore((state) => state.setTenantFilter);
  const navigate = useNavigate();

  const recentTickets = [...tickets]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5);

  const tenantFilterOptions = [
    { value: 'all', label: 'All Tenants' },
    ...tenants.map((t) => ({ value: t.id, label: t.name })),
  ];

  return (
    <div className="page-transition space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-surface-900">Dashboard</h1>
          <p className="text-sm text-surface-400 mt-0.5">Overview of your help desk</p>
        </div>
        <div className="w-48">
          <Select
            options={tenantFilterOptions}
            value={activeTenantFilter}
            onChange={(e) => setTenantFilter(e.target.value)}
          />
        </div>
      </div>

      {/* KPI Metrics */}
      <MetricsRow />

      {/* Charts & Tenants */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <TenantBarChart />
        <TenantGrid />
      </div>

      {/* Recent Tickets */}
      <div className="bg-white border border-surface-200 rounded-xl overflow-hidden animate-slide-up">
        <div className="px-5 py-4 border-b border-surface-100 flex items-center justify-between">
          <h3 className="text-sm font-semibold text-surface-700">Recent Tickets</h3>
          <button
            onClick={() => navigate('/tickets')}
            className="text-xs font-medium text-brand hover:text-brand-dark transition-colors"
          >
            View all →
          </button>
        </div>
        <TicketTable tickets={recentTickets} />
      </div>
    </div>
  );
}
