import { useSyncExternalStore, useMemo } from 'react';
const subs = new Set(), tsubs = new Set(), mem = {};
const ls = {
  get: (k) => { try { return localStorage.getItem(k); } catch { return null; } },
  set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* storage unavailable */ } },
};
const raw = (k) => mem[k] ?? ls.get(k) ?? '[]';
export const readList = (k) => { try { const v = JSON.parse(raw(k)); return Array.isArray(v) ? v : []; } catch { return []; } };
export const save = (k, v) => { const s = JSON.stringify(v); mem[k] = s; ls.set(k, s); subs.forEach((f) => f()); };
export const addItem = (k, item) => save(k, [...readList(k), item]);
export function useList(k) {
  const s = useSyncExternalStore((cb) => { subs.add(cb); return () => subs.delete(cb); }, () => raw(k), () => '[]');
  return useMemo(() => { try { const v = JSON.parse(s); return Array.isArray(v) ? v : []; } catch { return []; } }, [s]);
}
export function notify(m) { tsubs.forEach((f) => f(m)); }
export const onToast = (f) => { tsubs.add(f); return () => tsubs.delete(f); };
export const toggleFav = (id) => {
  const l = readList('vel_fav'); const has = l.includes(id);
  save('vel_fav', has ? l.filter((x) => x !== id) : [...l, id]);
  notify(has ? 'Removed from favorites' : 'Saved to favorites');
};
export const toggleCmp = (id) => {
  const l = readList('vel_cmp');
  if (l.includes(id)) { save('vel_cmp', l.filter((x) => x !== id)); notify('Removed from comparison'); return; }
  if (l.length >= 3) { notify('You can compare up to three vehicles. Remove one first.'); return; }
  save('vel_cmp', [...l, id]); notify('Added to comparison');
};
