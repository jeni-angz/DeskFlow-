import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Ticket, Settings, Users, BarChart3 } from 'lucide-react';
import useStore from '../../store/useStore';

const navItems = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/tickets', label: 'Tickets', icon: Ticket },
];

export default function Sidebar() {
  const auth = useStore((state) => state.auth);

  if (auth.role === 'customer') return null;

  return (
    <aside className="w-60 bg-white border-r border-surface-200 flex flex-col shrink-0">
      <nav className="flex-1 px-3 py-4 space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `sidebar-link ${isActive ? 'active' : 'text-surface-500'}`
            }
          >
            <item.icon className="w-[18px] h-[18px]" />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>
      <div className="p-3 border-t border-surface-100">
        <div className="px-3 py-2.5 rounded-lg bg-gradient-to-r from-brand-50 to-purple-50">
          <p className="text-xs font-semibold text-brand">DeskFlow Pro</p>
          <p className="text-[10px] text-surface-500 mt-0.5">Multi-tenant help desk</p>
        </div>
      </div>
    </aside>
  );
}
