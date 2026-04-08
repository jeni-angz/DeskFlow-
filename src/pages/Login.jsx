import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Headphones, ArrowRight, AlertCircle } from 'lucide-react';
import useStore from '../store/useStore';
import useTenant from '../hooks/useTenant';
import agents from '../data/agents';

const roles = ['agent', 'admin', 'customer'];

export default function Login() {
  const [activeRole, setActiveRole] = useState('agent');
  const [slug, setSlug] = useState('acme');
  const [email, setEmail] = useState('sarah@example.com');
  const [password, setPassword] = useState('password');
  const [error, setError] = useState('');
  const login = useStore((state) => state.login);
  const navigate = useNavigate();
  const { getTenantBySlug } = useTenant();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    const tenant = getTenantBySlug(slug.toLowerCase().trim());
    if (!tenant) {
      setError(`Organization "${slug}" not found. Try: acme, stellar, orbit, or nova`);
      return;
    }

    const userId =
      activeRole === 'customer'
        ? 'cust-1'
        : agents[0]?.id || 'agent-1';

    login(activeRole, tenant.id, userId);

    if (activeRole === 'customer') {
      navigate('/portal');
    } else {
      navigate('/dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-surface-50 flex items-center justify-center p-4">
      {/* Background decoration */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-brand/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative w-full max-w-md animate-scale-in">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 bg-brand rounded-2xl mb-4 shadow-lg shadow-brand/20">
            <Headphones className="w-7 h-7 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-surface-900 tracking-tight">DeskFlow</h1>
          <p className="text-sm text-surface-400 mt-1">Multi-tenant help desk platform</p>
        </div>

        {/* Card */}
        <div className="bg-white border border-surface-200 rounded-2xl shadow-xl shadow-surface-900/5 overflow-hidden">
          {/* Role Tabs */}
          <div className="flex border-b border-surface-200">
            {roles.map((role) => (
              <button
                key={role}
                onClick={() => setActiveRole(role)}
                className={`flex-1 py-3.5 text-sm font-semibold capitalize transition-all duration-200 ${
                  activeRole === role
                    ? 'text-brand border-b-2 border-brand bg-brand-50/30'
                    : 'text-surface-400 hover:text-surface-600 hover:bg-surface-50'
                }`}
              >
                {role}
              </button>
            ))}
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-surface-700">
                Organization Slug
              </label>
              <input
                type="text"
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                placeholder="e.g. acme, stellar, orbit, nova"
                className="input-base"
                required
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-surface-700">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="input-base"
                required
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-surface-700">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="input-base"
                required
              />
            </div>

            {error && (
              <div className="flex items-start gap-2 p-3 bg-red-50 border border-red-100 rounded-lg animate-fade-in">
                <AlertCircle className="w-4 h-4 text-red-500 mt-0.5 shrink-0" />
                <p className="text-xs text-red-600">{error}</p>
              </div>
            )}

            <button type="submit" className="btn-primary w-full mt-2">
              Sign in as <span className="capitalize">{activeRole}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Footer hint */}
          <div className="px-6 py-3 bg-surface-50/50 border-t border-surface-100">
            <p className="text-[11px] text-surface-400 text-center">
              Demo mode — no real authentication. Use slugs: acme, stellar, orbit, nova
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
