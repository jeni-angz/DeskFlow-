import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Clock, User, Building2 } from 'lucide-react';
import useStore from '../../store/useStore';
import useTenant from '../../hooks/useTenant';
import agents from '../../data/agents';
import { StatusBadge, PriorityBadge } from '../ui/Badge';
import Avatar from '../ui/Avatar';
import Select from '../ui/Select';
import TicketThread from './TicketThread';
import ReplyBox from './ReplyBox';

export default function TicketDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const tickets = useStore((state) => state.tickets);
  const updateTicketStatus = useStore((state) => state.updateTicketStatus);
  const updateTicketPriority = useStore((state) => state.updateTicketPriority);
  const updateTicketAgent = useStore((state) => state.updateTicketAgent);
  const { getTenantById } = useTenant();

  const ticket = tickets.find((t) => t.id === id);

  if (!ticket) {
    return (
      <div className="text-center py-20">
        <p className="text-surface-400">Ticket not found</p>
        <button onClick={() => navigate('/tickets')} className="btn-primary mt-4">
          Back to Tickets
        </button>
      </div>
    );
  }

  const tenant = getTenantById(ticket.tenantId);
  const agent = agents.find((a) => a.id === ticket.agentId);

  const formatDate = (dateStr) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const statusOptions = [
    { value: 'Open', label: 'Open' },
    { value: 'In progress', label: 'In Progress' },
    { value: 'Resolved', label: 'Resolved' },
    { value: 'Closed', label: 'Closed' },
  ];

  const priorityOptions = [
    { value: 'Urgent', label: 'Urgent' },
    { value: 'Medium', label: 'Medium' },
    { value: 'Low', label: 'Low' },
  ];

  const agentOptions = agents.map((a) => ({ value: a.id, label: a.name }));

  return (
    <div className="page-transition">
      <button
        onClick={() => navigate('/tickets')}
        className="btn-ghost mb-4 -ml-3"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Tickets
      </button>

      <div className="flex items-start justify-between mb-6">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <span className="font-mono text-sm font-semibold text-brand">{ticket.id}</span>
            <StatusBadge status={ticket.status} />
            <PriorityBadge priority={ticket.priority} />
          </div>
          <h1 className="text-xl font-bold text-surface-900">{ticket.subject}</h1>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Thread + Reply */}
        <div className="lg:col-span-2 space-y-0">
          <div className="bg-white border border-surface-200 rounded-xl">
            <div className="px-5 py-4 border-b border-surface-100">
              <h3 className="text-sm font-semibold text-surface-700">Conversation</h3>
            </div>
            <div className="px-5 py-5 max-h-[500px] overflow-y-auto">
              <TicketThread messages={ticket.messages} />
            </div>
            <ReplyBox ticketId={ticket.id} />
          </div>
        </div>

        {/* Sidebar info */}
        <div className="space-y-4">
          {/* Ticket Info */}
          <div className="bg-white border border-surface-200 rounded-xl p-5 space-y-4">
            <h3 className="text-sm font-semibold text-surface-700">Ticket Info</h3>

            <Select
              label="Status"
              options={statusOptions}
              value={ticket.status}
              onChange={(e) => updateTicketStatus(ticket.id, e.target.value)}
            />
            <Select
              label="Priority"
              options={priorityOptions}
              value={ticket.priority}
              onChange={(e) => updateTicketPriority(ticket.id, e.target.value)}
            />
            <Select
              label="Assigned Agent"
              options={agentOptions}
              value={ticket.agentId}
              onChange={(e) => updateTicketAgent(ticket.id, e.target.value)}
            />

            <div className="pt-2 border-t border-surface-100">
              <div className="flex items-center gap-2 text-xs text-surface-400">
                <Clock className="w-3.5 h-3.5" />
                Created {formatDate(ticket.createdAt)}
              </div>
            </div>
          </div>

          {/* Tenant Info */}
          {tenant && (
            <div className="bg-white border border-surface-200 rounded-xl p-5 space-y-3">
              <h3 className="text-sm font-semibold text-surface-700">Tenant</h3>
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold text-sm"
                  style={{ backgroundColor: tenant.color }}
                >
                  {tenant.name[0]}
                </div>
                <div>
                  <p className="text-sm font-semibold text-surface-800">{tenant.name}</p>
                  <p className="text-xs text-surface-400">{tenant.plan} plan</p>
                </div>
              </div>
            </div>
          )}

          {/* Customer Info */}
          <div className="bg-white border border-surface-200 rounded-xl p-5 space-y-3">
            <h3 className="text-sm font-semibold text-surface-700">Customer</h3>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-surface-200 flex items-center justify-center">
                <User className="w-5 h-5 text-surface-400" />
              </div>
              <div>
                <p className="text-sm font-semibold text-surface-800">{ticket.customerId}</p>
                <p className="text-xs text-surface-400">Customer</p>
              </div>
            </div>
          </div>

          {/* Assigned Agent */}
          {agent && (
            <div className="bg-white border border-surface-200 rounded-xl p-5 space-y-3">
              <h3 className="text-sm font-semibold text-surface-700">Assigned Agent</h3>
              <div className="flex items-center gap-3">
                <Avatar initials={agent.initials} color={agent.avatarColor} size="md" />
                <div>
                  <p className="text-sm font-semibold text-surface-800">{agent.name}</p>
                  <p className="text-xs text-surface-400">{agent.level} Agent</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
