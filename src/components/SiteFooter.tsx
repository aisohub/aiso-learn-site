import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/routing';

export async function SiteFooter() {
  const t = await getTranslations();

  return (
    <footer className="border-t border-white/10 mt-24">
      <div className="mx-auto max-w-container px-6 py-12 grid gap-10 md:grid-cols-4 text-sm">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-violet-400/40 bg-violet-500/10 px-3 py-1 text-xs text-violet-300">
            {t('footer.groupBadge')}
          </div>
          <p className="mt-4 text-slate-400">
            {t('meta.description')}
          </p>
        </div>

        <div>
          <h4 className="text-slate-300 font-medium mb-3">{t('footer.siblings')}</h4>
          <ul className="space-y-2 text-slate-400">
            <li><a href="https://aiso-hub.com">{t('footer.hub')}</a></li>
            <li><a href="https://aiso-dev.com">{t('footer.dev')}</a></li>
            <li><a href="https://aiso-buzz.com">{t('footer.buzz')}</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-slate-300 font-medium mb-3">AISO Learn</h4>
          <ul className="space-y-2 text-slate-400">
            <li><Link href="/services">{t('nav.services')}</Link></li>
            <li><Link href="/scorecard">{t('nav.scorecard')}</Link></li>
            <li><Link href="/resources">{t('nav.resources')}</Link></li>
            <li><Link href="/about">{t('nav.about')}</Link></li>
            <li><Link href="/contact">{t('nav.contact')}</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-slate-300 font-medium mb-3">{t('footer.legal')}</h4>
          <ul className="space-y-2 text-slate-400">
            <li><Link href="/legal/privacy">{t('footer.privacy')}</Link></li>
            <li><Link href="/legal/terms">{t('footer.terms')}</Link></li>
            <li><Link href="/legal/imprint">{t('footer.imprint')}</Link></li>
            <li><Link href="/legal/cookies">{t('footer.cookies')}</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/5 py-6 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} AISO Learn · AISO Group
      </div>
    </footer>
  );
}
