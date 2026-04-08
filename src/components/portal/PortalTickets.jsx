import useStore from '../../store/useStore';
import { StatusBadge, PriorityBadge } from '../ui/Badge';

export default function PortalTickets() {
  const tickets = useStore((state) => state.tickets);
  const auth = useStore((state) => state.auth);

  const myTickets = tickets.filter((t) => t.tenantId === auth.tenantId);

  const formatDate = (dateStr) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
  };

  if (myTickets.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-surface-400 text-sm">You have no tickets yet.</p>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-lg font-bold text-surface-900 mb-4">My Tickets</h2>
      <div className="bg-white border border-surface-200 rounded-xl overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-surface-200 bg-surface-50/50">
              <th className="text-left text-xs font-semibold text-surface-500 uppercase tracking-wider px-4 py-3">ID</th>
              <th className="text-left text-xs font-semibold text-surface-500 uppercase tracking-wider px-4 py-3">Subject</th>
              <th className="text-left text-xs font-semibold text-surface-500 uppercase tracking-wider px-4 py-3">Status</th>
              <th className="text-left text-xs font-semibold text-surface-500 uppercase tracking-wider px-4 py-3">Priority</th>
              <th className="text-left text-xs font-semibold text-surface-500 uppercase tracking-wider px-4 py-3">Created</th>
            </tr>
          </thead>
          <tbody>
            {myTickets.map((ticket) => (
              <tr key={ticket.id} className="table-row">
                <td className="px-4 py-3.5">
                  <span className="font-mono text-xs font-semibold text-brand">{ticket.id}</span>
                </td>
                <td className="px-4 py-3.5">
                  <span className="text-sm font-medium text-surface-800">{ticket.subject}</span>
                </td>
                <td className="px-4 py-3.5">
                  <StatusBadge status={ticket.status} />
                </td>
                <td className="px-4 py-3.5">
                  <PriorityBadge priority={ticket.priority} />
                </td>
                <td className="px-4 py-3.5">
                  <span className="text-xs text-surface-400">{formatDate(ticket.createdAt)}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
