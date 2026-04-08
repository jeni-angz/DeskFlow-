export default function Button({ children, variant = 'primary', className = '', ...props }) {
  const base = 'inline-flex items-center justify-center gap-2 text-sm font-semibold rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed';

  const variants = {
    primary: `${base} px-4 py-2.5 bg-brand text-white hover:bg-brand-dark focus:ring-brand/30`,
    secondary: `${base} px-4 py-2.5 bg-white text-surface-700 border border-surface-200 hover:bg-surface-50 hover:border-surface-300 focus:ring-surface-200`,
    ghost: `${base} px-3 py-2 text-surface-600 hover:bg-surface-100 hover:text-surface-800 focus:ring-surface-200`,
    danger: `${base} px-4 py-2.5 bg-red-600 text-white hover:bg-red-700 focus:ring-red-300`,
  };

  return (
    <button className={`${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}
