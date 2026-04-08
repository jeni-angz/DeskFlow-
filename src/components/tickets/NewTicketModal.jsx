import { useState } from 'react';
import Modal from '../ui/Modal';
import Input from '../ui/Input';
import Select from '../ui/Select';
import Button from '../ui/Button';
import useStore from '../../store/useStore';
import tenants from '../../data/tenants';

export default function NewTicketModal({ isOpen, onClose }) {
  const createTicket = useStore((state) => state.createTicket);
  const auth = useStore((state) => state.auth);

  const [form, setForm] = useState({
    subject: '',
    tenantId: tenants[0]?.id || '',
    priority: 'Medium',
    description: '',
  });

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.subject.trim() || !form.description.trim()) return;

    const ticket = {
      id: `TKT-${1000 + Math.floor(Math.random() * 9000)}`,
      subject: form.subject.trim(),
      tenantId: form.tenantId,
      priority: form.priority,
      status: 'Open',
      createdAt: new Date().toISOString(),
      agentId: auth.userId || 'agent-1',
      customerId: `cust-${Date.now()}`,
      messages: [
        {
          id: `msg-${Date.now()}`,
          authorId: `cust-${Date.now()}`,
          role: 'customer',
          text: form.description.trim(),
          createdAt: new Date().toISOString(),
        },
      ],
    };

    createTicket(ticket);
    setForm({ subject: '', tenantId: tenants[0]?.id || '', priority: 'Medium', description: '' });
    onClose();
  };

  const tenantOptions = tenants.map((t) => ({ value: t.id, label: t.name }));
  const priorityOptions = [
    { value: 'Urgent', label: 'Urgent' },
    { value: 'Medium', label: 'Medium' },
    { value: 'Low', label: 'Low' },
  ];

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Create New Ticket" size="md">
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Subject"
          placeholder="Brief description of the issue"
          value={form.subject}
          onChange={handleChange('subject')}
          required
        />
        <div className="grid grid-cols-2 gap-4">
          <Select
            label="Tenant"
            options={tenantOptions}
            value={form.tenantId}
            onChange={handleChange('tenantId')}
          />
          <Select
            label="Priority"
            options={priorityOptions}
            value={form.priority}
            onChange={handleChange('priority')}
          />
        </div>
        <div className="space-y-1.5">
          <label className="block text-sm font-medium text-surface-700">Description</label>
          <textarea
            value={form.description}
            onChange={handleChange('description')}
            placeholder="Detailed description of the issue..."
            rows={4}
            className="input-base resize-none"
            required
          />
        </div>
        <div className="flex justify-end gap-3 pt-2">
          <Button variant="secondary" type="button" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit">
            Create Ticket
          </Button>
        </div>
      </form>
    </Modal>
  );
}
