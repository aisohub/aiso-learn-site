import { getTranslations, getLocale } from 'next-intl/server';
import { Link } from '@/i18n/routing';
import { LocaleSwitcher } from './LocaleSwitcher';

export async function SiteHeader() {
  const t = await getTranslations();
  const locale = await getLocale();

  return (
    <header className="border-b border-white/10">
      <div className="mx-auto max-w-container px-6 h-16 flex items-center justify-between">
        <Link href="/" className="font-semibold text-white hover:no-underline">
          <span className="text-violet-400">AISO</span> Learn
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm text-slate-300">
          <Link href="/services">{t('nav.services')}</Link>
          <Link href="/scorecard">{t('nav.scorecard')}</Link>
          <Link href="/resources">{t('nav.resources')}</Link>
          <Link href="/about">{t('nav.about')}</Link>
          <Link href="/contact">{t('nav.contact')}</Link>
        </nav>
        <div className="flex items-center gap-4">
          <LocaleSwitcher current={locale} />
          <Link
            href="/scorecard"
            className="hidden sm:inline-flex rounded-md bg-violet-500 hover:bg-violet-600 text-white px-4 py-2 text-sm font-medium hover:no-underline transition-colors"
          >
            {t('nav.cta')}
          </Link>
        </div>
      </div>
    </header>
  );
}
