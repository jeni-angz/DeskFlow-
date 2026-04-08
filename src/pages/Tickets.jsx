import { useState, useMemo } from 'react';
import { Search, Plus } from 'lucide-react';
import useTickets from '../hooks/useTickets';
import useStore from '../store/useStore';
import tenants from '../data/tenants';
import TicketTable from '../components/tickets/TicketTable';
import NewTicketModal from '../components/tickets/NewTicketModal';
import Select from '../components/ui/Select';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';

export default function Tickets() {
  const { tickets } = useTickets();
  const activeTenantFilter = useStore((state) => state.activeTenantFilter);
  const setTenantFilter = useStore((state) => state.setTenantFilter);

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [showNewTicket, setShowNewTicket] = useState(false);

  const filtered = useMemo(() => {
    let result = [...tickets];

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter((t) => t.subject.toLowerCase().includes(q));
    }

    if (statusFilter !== 'all') {
      result = result.filter((t) => t.status === statusFilter);
    }

    return result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }, [tickets, search, statusFilter]);

  const tenantFilterOptions = [
    { value: 'all', label: 'All Tenants' },
    ...tenants.map((t) => ({ value: t.id, label: t.name })),
  ];

  const statusOptions = [
    { value: 'all', label: 'All Status' },
    { value: 'Open', label: 'Open' },
    { value: 'In progress', label: 'In Progress' },
    { value: 'Resolved', label: 'Resolved' },
    { value: 'Closed', label: 'Closed' },
  ];

  return (
    <div className="page-transition space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-surface-900">Tickets</h1>
          <p className="text-sm text-surface-400 mt-0.5">{filtered.length} tickets</p>
        </div>
        <Button onClick={() => setShowNewTicket(true)}>
          <Plus className="w-4 h-4" />
          New Ticket
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1">
          <Input
            icon={Search}
            placeholder="Search tickets by subject..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="w-44">
          <Select
            options={statusOptions}
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          />
        </div>
        <div className="w-44">
          <Select
            options={tenantFilterOptions}
            value={activeTenantFilter}
            onChange={(e) => setTenantFilter(e.target.value)}
          />
        </div>
      </div>

      {/* Table */}
      <div className="bg-white border border-surface-200 rounded-xl overflow-hidden">
        <TicketTable tickets={filtered} />
      </div>

      <NewTicketModal isOpen={showNewTicket} onClose={() => setShowNewTicket(false)} />
    </div>
  );
}
