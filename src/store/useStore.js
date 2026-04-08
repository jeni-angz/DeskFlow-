import { create } from 'zustand';
import seedTickets from '../data/tickets';

const useStore = create((set, get) => ({
  auth: {
    role: null,
    tenantId: null,
    userId: null,
  },

  activeTenantFilter: 'all',

  tickets: [...seedTickets],

  login: (role, tenantId, userId) =>
    set({
      auth: { role, tenantId, userId },
    }),

  logout: () =>
    set({
      auth: { role: null, tenantId: null, userId: null },
      activeTenantFilter: 'all',
    }),

  setTenantFilter: (id) =>
    set({ activeTenantFilter: id }),

  addMessage: (ticketId, message) =>
    set((state) => ({
      tickets: state.tickets.map((ticket) =>
        ticket.id === ticketId
          ? { ...ticket, messages: [...ticket.messages, message] }
          : ticket
      ),
    })),

  updateTicketStatus: (ticketId, status) =>
    set((state) => ({
      tickets: state.tickets.map((ticket) =>
        ticket.id === ticketId ? { ...ticket, status } : ticket
      ),
    })),

  updateTicketPriority: (ticketId, priority) =>
    set((state) => ({
      tickets: state.tickets.map((ticket) =>
        ticket.id === ticketId ? { ...ticket, priority } : ticket
      ),
    })),

  updateTicketAgent: (ticketId, agentId) =>
    set((state) => ({
      tickets: state.tickets.map((ticket) =>
        ticket.id === ticketId ? { ...ticket, agentId } : ticket
      ),
    })),

  createTicket: (ticket) =>
    set((state) => ({
      tickets: [ticket, ...state.tickets],
    })),
}));

export default useStore;
