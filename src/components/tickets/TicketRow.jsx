import { useNavigate } from 'react-router-dom';
import { StatusBadge, PriorityBadge } from '../ui/Badge';
import Avatar from '../ui/Avatar';
import agents from '../../data/agents';

export default function TicketRow({ ticket }) {
  const navigate = useNavigate();
  const agent = agents.find((a) => a.id === ticket.agentId);

  const formatDate = (dateStr) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
  };

  return (
    <tr
      className="table-row"
      onClick={() => navigate(`/tickets/${ticket.id}`)}
    >
      <td className="px-4 py-3.5">
        <span className="font-mono text-xs font-semibold text-brand">{ticket.id}</span>
      </td>
      <td className="px-4 py-3.5">
        <span className="text-sm font-medium text-surface-800 line-clamp-1">{ticket.subject}</span>
      </td>
      <td className="px-4 py-3.5">
        <StatusBadge status={ticket.status} />
      </td>
      <td className="px-4 py-3.5">
        <PriorityBadge priority={ticket.priority} />
      </td>
      <td className="px-4 py-3.5">
        {agent && (
          <div className="flex items-center gap-2">
            <Avatar initials={agent.initials} color={agent.avatarColor} size="sm" />
            <span className="text-sm text-surface-600 hidden lg:inline">{agent.name}</span>
          </div>
        )}
      </td>
      <td className="px-4 py-3.5">
        <span className="text-xs text-surface-400">{formatDate(ticket.createdAt)}</span>
      </td>
    </tr>
  );
}
