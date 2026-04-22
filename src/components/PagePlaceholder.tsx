import { getTranslations } from 'next-intl/server';

/**
 * Reusable page skeleton. Renders an H1 + "content in progress" subline
 * pulled from the locale message bundle. Copy flows in later from
 * marketing-team-lead + translation workstream.
 */
export async function PagePlaceholder({
  titleKey,
  path,
}: {
  /** dot-path into `pages.*`, e.g. 'services' → pages.services.h1 */
  titleKey: string;
  /** current route path, for "you are here" microcopy */
  path: string;
}) {
  const t = await getTranslations();
  return (
    <section className="mx-auto max-w-container px-6 py-24 md:py-32">
      <p className="text-violet-400 text-sm font-medium tracking-wide uppercase mb-4">
        {path}
      </p>
      <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-white">
        {t(`pages.${titleKey}.h1`)}
      </h1>
      <p className="mt-6 text-slate-400 max-w-2xl">{t('meta.placeholder')}</p>
    </section>
  );
}
