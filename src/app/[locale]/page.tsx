import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/routing';

type Params = Promise<{ locale: string }>;

export default async function HomePage({ params }: { params: Params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();

  return (
    <>
      {/* HERO — ported from Phase 1 coming-soon, reskinned with Brand Bible tokens */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(139,92,246,0.25),transparent_60%)]" />
        <div className="mx-auto max-w-container px-6 pt-24 pb-32 md:pt-36 md:pb-44 text-center">
          <p className="text-violet-400 text-sm font-medium tracking-widest uppercase mb-6">
            {t('meta.groupBadge')}
          </p>
          <h1 className="text-5xl md:text-7xl font-semibold tracking-tight text-white leading-[1.05]">
            {t('home.h1')}
          </h1>
          <p className="mt-8 text-lg md:text-xl text-slate-300 max-w-2xl mx-auto">
            {t('home.sub')}
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/scorecard"
              className="inline-flex rounded-md bg-violet-500 hover:bg-violet-600 px-6 py-3 text-white font-medium hover:no-underline transition-colors"
            >
              {t('nav.cta')}
            </Link>
            <Link
              href="/services"
              className="inline-flex rounded-md border border-white/20 hover:border-white/40 px-6 py-3 text-slate-100 font-medium hover:no-underline transition-colors"
            >
              {t('nav.services')}
            </Link>
          </div>
        </div>
      </section>

      {/* Placeholder blocks for service ladder / proof / pillar teasers — copy TBD */}
      <section className="mx-auto max-w-container px-6 pb-24">
        <p className="text-slate-500 text-sm">{t('meta.placeholder')}</p>
      </section>
    </>
  );
}
