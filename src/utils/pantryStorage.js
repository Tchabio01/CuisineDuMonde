import { useState, useEffect } from 'react';

const STORAGE_KEY = 'cdm_pantry_v1';
const DEFAULT_ITEMS = ['Poulet', 'Tomates', 'Oignon'];

export function loadPantry() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === null) return null;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export function savePantry(items) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch (e) {
    console.error('Impossible de sauvegarder le garde-manger :', e);
  }
}

export function usePantry() {
  const [items, setItems] = useState(() => {
    const stored = loadPantry();
    return stored !== null ? stored : DEFAULT_ITEMS;
  });

  useEffect(() => {
    savePantry(items);
  }, [items]);

  return [items, setItems];
}
