'use client';

import { routing } from '@/i18n/routing';
import { usePathname, useRouter } from '@/i18n/routing';

export function LocaleSwitcher({ current }: { current: string }) {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <select
      aria-label="Language"
      className="bg-transparent text-slate-300 text-sm border border-white/20 rounded px-2 py-1 focus:outline-none focus:border-violet-400"
      defaultValue={current}
      onChange={(e) => {
        router.replace(pathname, { locale: e.target.value as (typeof routing.locales)[number] });
      }}
    >
      {routing.locales.map((loc) => (
        <option key={loc} value={loc} className="bg-navy">
          {loc.toUpperCase()}
        </option>
      ))}
    </select>
  );
}
