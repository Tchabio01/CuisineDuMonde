import React from 'react';
import { Sparkles, CalendarDays, ShoppingCart, Zap } from 'lucide-react';
import { useShoppingCart } from '../../context/ShoppingCartContext';

export function QuickActions({ onNavigate }) {
  const { cartItems } = useShoppingCart();
  const pendingCount = cartItems.filter(i => !i.completed).length;

  const actions = [
    {
      label: 'Cuisiner maintenant',
      desc: 'Avec ce que j\'ai',
      icon: Sparkles,
      color: 'from-orange-500 to-amber-600',
      onClick: () => onNavigate('fridge')
    },
    {
      label: 'Mon planning',
      desc: 'Semaine en cours',
      icon: CalendarDays,
      color: 'from-stone-700 to-stone-900',
      onClick: () => onNavigate('planner')
    },
    {
      label: 'Liste de courses',
      desc: pendingCount > 0 ? `${pendingCount} article${pendingCount > 1 ? 's' : ''} à acheter` : 'Vide',
      icon: ShoppingCart,
      color: 'from-emerald-600 to-teal-700',
      badge: pendingCount > 0 ? pendingCount : null,
      onClick: () => onNavigate('cart')
    },
    {
      label: 'Batch cooking',
      desc: 'Générer depuis le planning',
      icon: Zap,
      color: 'from-amber-600 to-orange-700',
      onClick: () => onNavigate('cart')
    }
  ];

  return (
    <section>
      <h2 className="text-xs font-bold uppercase tracking-wider text-stone-400 mb-3 px-1">
        Actions rapides
      </h2>
      <div className="grid grid-cols-2 gap-3">
        {actions.map((action) => {
          const Icon = action.icon;
          return (
            <button
              key={action.label}
              onClick={action.onClick}
              className={`relative text-left rounded-2xl bg-gradient-to-br ${action.color} text-white p-4 shadow-md hover:shadow-lg active:scale-[0.97] transition-all overflow-hidden group`}
            >
              <div className="absolute -right-4 -top-4 w-24 h-24 rounded-full bg-white/10 blur-2xl pointer-events-none" />
              <Icon className="w-5 h-5 mb-2 opacity-90" />
              <div className="font-bold text-sm leading-tight">{action.label}</div>
              <div className="text-[11px] opacity-80 mt-0.5">{action.desc}</div>
              {action.badge && (
                <span className="absolute top-2 right-2 bg-white text-stone-900 text-[10px] font-black rounded-full w-6 h-6 flex items-center justify-center shadow-md">
                  {action.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
}
