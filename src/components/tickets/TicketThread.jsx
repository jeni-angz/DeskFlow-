import agents from '../../data/agents';
import Avatar from '../ui/Avatar';

export default function TicketThread({ messages }) {
  const formatTime = (dateStr) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="space-y-4">
      {messages.map((msg) => {
        const isAgent = msg.role === 'agent';
        const isNote = msg.role === 'note';
        const agent = isAgent ? agents.find((a) => a.id === msg.authorId) : null;

        if (isNote) {
          return (
            <div key={msg.id} className="flex justify-center animate-slide-up">
              <div className="max-w-lg bg-surface-100 border border-surface-200 rounded-xl px-5 py-3">
                <p className="text-xs font-semibold text-surface-400 mb-1">Internal Note</p>
                <p className="text-sm text-surface-600">{msg.text}</p>
                <p className="text-[10px] text-surface-400 mt-2">{formatTime(msg.createdAt)}</p>
              </div>
            </div>
          );
        }

        return (
          <div
            key={msg.id}
            className={`flex ${isAgent ? 'justify-end' : 'justify-start'} animate-slide-up`}
          >
            <div className={`flex gap-3 max-w-[75%] ${isAgent ? 'flex-row-reverse' : ''}`}>
              {isAgent && agent ? (
                <Avatar initials={agent.initials} color={agent.avatarColor} size="sm" />
              ) : (
                <div className="w-7 h-7 rounded-full bg-surface-300 flex items-center justify-center text-[10px] font-semibold text-white shrink-0">
                  C
                </div>
              )}
              <div>
                <div
                  className={`rounded-2xl px-4 py-3 ${
                    isAgent
                      ? 'bg-brand text-white rounded-tr-sm'
                      : 'bg-white border border-surface-200 text-surface-800 rounded-tl-sm'
                  }`}
                >
                  <p className="text-sm leading-relaxed">{msg.text}</p>
                </div>
                <p className={`text-[10px] text-surface-400 mt-1.5 ${isAgent ? 'text-right' : ''}`}>
                  {isAgent && agent ? agent.name : 'Customer'} · {formatTime(msg.createdAt)}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
