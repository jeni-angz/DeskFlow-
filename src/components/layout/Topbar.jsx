import { useNavigate } from 'react-router-dom';
import { LogOut, Headphones } from 'lucide-react';
import useStore from '../../store/useStore';
import useTenant from '../../hooks/useTenant';
import agents from '../../data/agents';
import Avatar from '../ui/Avatar';

export default function Topbar() {
  const auth = useStore((state) => state.auth);
  const logout = useStore((state) => state.logout);
  const navigate = useNavigate();
  const { currentTenant } = useTenant();

  const agent = agents.find((a) => a.id === auth.userId);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="h-16 bg-white border-b border-surface-200 px-6 flex items-center justify-between shrink-0 z-30">
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-brand rounded-lg flex items-center justify-center">
            <Headphones className="w-4.5 h-4.5 text-white" />
          </div>
          <span className="text-lg font-bold text-surface-900 tracking-tight">DeskFlow</span>
        </div>
        {currentTenant && (
          <div
            className="ml-3 flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold"
            style={{
              backgroundColor: `${currentTenant.color}15`,
              color: currentTenant.color,
            }}
          >
            <span
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: currentTenant.color }}
            />
            {currentTenant.name}
          </div>
        )}
      </div>

      <div className="flex items-center gap-3">
        <div className="text-right mr-2 hidden sm:block">
          <p className="text-sm font-semibold text-surface-800">
            {agent ? agent.name : auth.role === 'customer' ? 'Customer' : 'User'}
          </p>
          <p className="text-xs text-surface-400 capitalize">{auth.role}</p>
        </div>
        {agent ? (
          <Avatar initials={agent.initials} color={agent.avatarColor} size="md" />
        ) : (
          <div className="w-9 h-9 rounded-full bg-surface-200 flex items-center justify-center text-xs font-semibold text-surface-500">
            {auth.role?.[0]?.toUpperCase() || 'U'}
          </div>
        )}
        <button
          onClick={handleLogout}
          className="p-2 rounded-lg text-surface-400 hover:text-red-500 hover:bg-red-50 transition-all duration-200"
          title="Logout"
        >
          <LogOut className="w-4.5 h-4.5" />
        </button>
      </div>
    </header>
  );
}
