import React, { useState, useEffect } from 'react';
import { BookOpen, CalendarDays, ShoppingCart, Package } from 'lucide-react';
import { useShoppingCart } from '../../context/ShoppingCartContext';
import { readStorageCount } from '../../utils/homeHelpers';

function AnimatedNumber({ value }) {
  const [display, setDisplay] = useState(0);
  useEffect(() => {
    if (value === 0) { setDisplay(0); return; }
    let raf;
    const start = performance.now();
    const duration = 600;
    const step = (now) => {
      const t = Math.min((now - start) / duration, 1);
      setDisplay(Math.round(t * value));
      if (t < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [value]);
  return <>{display}</>;
}

export function StatsCards({ totalRecipes }) {
  const { cartItems } = useShoppingCart();
  const [plannedCount, setPlannedCount] = useState(0);
  const [pantryCount, setPantryCount] = useState(0);

  useEffect(() => {
    setPlannedCount(readStorageCount('cdm_meal_plan_v1'));
    setPantryCount(readStorageCount('cdm_pantry_v1'));
  }, []);

  const pendingCart = cartItems.filter(i => !i.completed).length;

  const stats = [
    { icon: BookOpen, label: 'Recettes', value: totalRecipes, color: 'text-brand-600 bg-brand-50' },
    { icon: CalendarDays, label: 'Repas planifiés', value: plannedCount, color: 'text-blue-600 bg-blue-50' },
    { icon: ShoppingCart, label: 'À acheter', value: pendingCart, color: 'text-emerald-600 bg-emerald-50' },
    { icon: Package, label: 'Garde-manger', value: pantryCount, color: 'text-amber-600 bg-amber-50' }
  ];

  return (
    <section>
      <h2 className="text-xs font-bold uppercase tracking-wider text-stone-400 mb-3 px-1">
        Vue d'ensemble
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="bg-white rounded-2xl border border-stone-200/80 p-3 shadow-xs"
            >
              <div className={`inline-flex p-1.5 rounded-lg ${stat.color} mb-2`}>
                <Icon className="w-4 h-4" />
              </div>
              <div className="text-2xl font-black text-stone-900 leading-none">
                <AnimatedNumber value={stat.value} />
              </div>
              <div className="text-[11px] font-semibold text-stone-500 mt-1">
                {stat.label}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
