import TicketRow from './TicketRow';

export default function TicketTable({ tickets }) {
  if (tickets.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-surface-400 text-sm">No tickets found</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-surface-200 bg-surface-50/50">
            <th className="text-left text-xs font-semibold text-surface-500 uppercase tracking-wider px-4 py-3 sticky top-0 bg-surface-50/50">ID</th>
            <th className="text-left text-xs font-semibold text-surface-500 uppercase tracking-wider px-4 py-3 sticky top-0 bg-surface-50/50">Subject</th>
            <th className="text-left text-xs font-semibold text-surface-500 uppercase tracking-wider px-4 py-3 sticky top-0 bg-surface-50/50">Status</th>
            <th className="text-left text-xs font-semibold text-surface-500 uppercase tracking-wider px-4 py-3 sticky top-0 bg-surface-50/50">Priority</th>
            <th className="text-left text-xs font-semibold text-surface-500 uppercase tracking-wider px-4 py-3 sticky top-0 bg-surface-50/50">Agent</th>
            <th className="text-left text-xs font-semibold text-surface-500 uppercase tracking-wider px-4 py-3 sticky top-0 bg-surface-50/50">Created</th>
          </tr>
        </thead>
        <tbody>
          {tickets.map((ticket) => (
            <TicketRow key={ticket.id} ticket={ticket} />
          ))}
        </tbody>
      </table>
    </div>
  );
}
