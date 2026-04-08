import { useState } from 'react';
import { PlusCircle, MessageSquare, BookOpen, Radio } from 'lucide-react';
import useTenant from '../../hooks/useTenant';
import useStore from '../../store/useStore';
import NewTicketModal from '../tickets/NewTicketModal';
import PortalTickets from './PortalTickets';

export default function PortalHome() {
  const { currentTenant } = useTenant();
  const [showNewTicket, setShowNewTicket] = useState(false);
  const [view, setView] = useState('home');

  if (!currentTenant) return null;

  if (view === 'tickets') {
    return (
      <div>
        <button onClick={() => setView('home')} className="btn-ghost mb-4 -ml-3">
          ← Back to Help Center
        </button>
        <PortalTickets />
      </div>
    );
  }

  const actions = [
    {
      icon: PlusCircle,
      title: 'Submit Ticket',
      desc: 'Create a new support request',
      onClick: () => setShowNewTicket(true),
      color: 'bg-brand text-white',
    },
    {
      icon: MessageSquare,
      title: 'My Tickets',
      desc: 'View your open & past tickets',
      onClick: () => setView('tickets'),
      color: 'bg-emerald-500 text-white',
    },
    {
      icon: BookOpen,
      title: 'Knowledge Base',
      desc: 'Browse articles & guides',
      onClick: () => {},
      color: 'bg-amber-500 text-white',
    },
    {
      icon: Radio,
      title: 'Live Chat',
      desc: 'Talk to an agent in real time',
      onClick: () => {},
      color: 'bg-purple-500 text-white',
    },
  ];

  return (
    <div className="page-transition max-w-3xl mx-auto">
      {/* Branded Header */}
      <div
        className="rounded-2xl px-8 py-10 mb-8 text-white relative overflow-hidden"
        style={{ backgroundColor: currentTenant.color }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent" />
        <div className="relative">
          <p className="text-sm font-medium text-white/80 mb-1">
            {currentTenant.name} · Help Center
          </p>
          <h1 className="text-2xl font-bold mb-2">How can we help you?</h1>
          <p className="text-sm text-white/70">
            Browse our resources or submit a support ticket below.
          </p>
        </div>
      </div>

      {/* Action Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {actions.map((action) => (
          <div
            key={action.title}
            onClick={action.onClick}
            className="card-hover cursor-pointer bg-white border border-surface-200 rounded-xl p-5 flex items-start gap-4"
          >
            <div className={`p-3 rounded-xl ${action.color} shrink-0`}>
              <action.icon className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-surface-800">{action.title}</p>
              <p className="text-xs text-surface-400 mt-0.5">{action.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <NewTicketModal isOpen={showNewTicket} onClose={() => setShowNewTicket(false)} />
    </div>
  );
}
