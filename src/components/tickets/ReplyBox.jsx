import { useState } from 'react';
import { Send, StickyNote } from 'lucide-react';
import useStore from '../../store/useStore';

export default function ReplyBox({ ticketId }) {
  const [text, setText] = useState('');
  const addMessage = useStore((state) => state.addMessage);
  const auth = useStore((state) => state.auth);

  const handleSend = (role) => {
    if (!text.trim()) return;

    const message = {
      id: `msg-${Date.now()}`,
      authorId: auth.userId || 'agent-1',
      role,
      text: text.trim(),
      createdAt: new Date().toISOString(),
    };

    addMessage(ticketId, message);
    setText('');
  };

  return (
    <div className="border-t border-surface-200 bg-white p-4 rounded-b-xl">
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type your reply..."
        rows={3}
        className="input-base resize-none mb-3"
        onKeyDown={(e) => {
          if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
            handleSend('agent');
          }
        }}
      />
      <div className="flex items-center justify-between">
        <p className="text-[10px] text-surface-400">Ctrl+Enter to send</p>
        <div className="flex items-center gap-2">
          <button
            onClick={() => handleSend('note')}
            className="btn-ghost text-xs"
            disabled={!text.trim()}
          >
            <StickyNote className="w-3.5 h-3.5" />
            Add Note
          </button>
          <button
            onClick={() => handleSend('agent')}
            className="btn-primary text-xs"
            disabled={!text.trim()}
          >
            <Send className="w-3.5 h-3.5" />
            Send Reply
          </button>
        </div>
      </div>
    </div>
  );
}
