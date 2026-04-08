import { useMemo } from 'react';
import useStore from '../store/useStore';

export default function useTickets() {
  const tickets = useStore((state) => state.tickets);
  const activeTenantFilter = useStore((state) => state.activeTenantFilter);
  const auth = useStore((state) => state.auth);

  const filtered = useMemo(() => {
    let result = [...tickets];

    if (auth.role === 'customer') {
      result = result.filter((t) => t.tenantId === auth.tenantId);
    }

    if (activeTenantFilter !== 'all') {
      result = result.filter((t) => t.tenantId === activeTenantFilter);
    }

    return result;
  }, [tickets, activeTenantFilter, auth.role, auth.tenantId]);

  const stats = useMemo(() => {
    const open = filtered.filter((t) => t.status === 'Open').length;
    const inProgress = filtered.filter((t) => t.status === 'In progress').length;
    const resolved = filtered.filter((t) => t.status === 'Resolved').length;
    const closed = filtered.filter((t) => t.status === 'Closed').length;
    const total = filtered.length;
    const satisfaction = total > 0 ? Math.round(((resolved + closed) / total) * 100) : 0;

    return { open, inProgress, resolved, closed, total, satisfaction };
  }, [filtered]);

  return { tickets: filtered, stats, allTickets: tickets };
}
