import { useMemo } from 'react';
import tenants from '../data/tenants';
import useStore from '../store/useStore';

export default function useTenant() {
  const auth = useStore((state) => state.auth);

  const currentTenant = useMemo(() => {
    if (!auth.tenantId) return null;
    return tenants.find((t) => t.id === auth.tenantId) || null;
  }, [auth.tenantId]);

  const getTenantById = (id) => tenants.find((t) => t.id === id) || null;
  const getTenantBySlug = (slug) => tenants.find((t) => t.slug === slug) || null;

  return { currentTenant, tenants, getTenantById, getTenantBySlug };
}
