import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import type { Locale } from '@/data/types';
import { t as tt } from '@/data/types';
import { footerPolicyLinks, secondaryNav } from '@/data/navigation';
import { contactInfo, importantLinks, siteMeta, socialLinks } from '@/data/site';
import { ExternalLink } from './ExternalLink';
import { CsmrdaLogo } from './CsmrdaLogo';

export async function SiteFooter({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: 'footer' });
  const tc = await getTranslations({ locale, namespace: 'common' });

  return (
    <footer className="mt-auto border-t-4 border-saffron bg-navy text-white">
      <div className="mx-auto max-w-content px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-4 border-b border-white/15 pb-10 sm:flex-row sm:items-center sm:justify-between">
          <Link href="/" className="inline-flex rounded-card focus-visible:outline focus-visible:outline-2 focus-visible:outline-saffron">
            <CsmrdaLogo locale={locale} size="footer" />
          </Link>
          <p className="max-w-md text-sm text-white/75">
            {tc('siteName')}
          </p>
        </div>
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <h2 className="mb-3 font-semibold">{t('policies')}</h2>
            <ul className="space-y-2 text-sm">
              {footerPolicyLinks.map((l) => (
                <li key={l.id}>
                  <Link href={l.href} className="hover:underline">
                    {tt(l.label, locale)}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/sitemap" className="hover:underline">
                  {tc('sitemap')}
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h2 className="mb-3 font-semibold">{t('importantLinks')}</h2>
            <ul className="space-y-2 text-sm">
              {importantLinks.map((l) => (
                <li key={l.href}>
                  <ExternalLink href={l.href} srExternal={tc('externalLink')} className="hover:underline">
                    {tt(l.label, locale)}
                  </ExternalLink>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="mb-3 font-semibold">{locale === 'mr' ? 'संपर्क' : 'Contact'}</h2>
            <p className="text-sm">
              <span className="block font-medium">{t('helpline')}: {contactInfo.helpline}</span>
              <span className="mt-2 block">{tt(contactInfo.address, locale)}</span>
              <Link href="/contact#feedback" className="mt-2 inline-block underline">
                {tc('feedback')}
              </Link>
            </p>
          </div>
          <div>
            <h2 className="mb-3 font-semibold">{locale === 'mr' ? 'इतर' : 'More'}</h2>
            <ul className="space-y-2 text-sm">
              {secondaryNav.map((l) => (
                <li key={l.id}>
                  <Link href={l.href} className="hover:underline">
                    {tt(l.label, locale)}
                  </Link>
                </li>
              ))}
              {socialLinks.map((s) => (
                <li key={s.label}>
                  <ExternalLink href={s.href} srExternal={tc('externalLink')} className="hover:underline">
                    {s.label}
                  </ExternalLink>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mt-8 border-t border-white/20 pt-6 text-sm text-white/80">
          {tc('lastUpdated')}: {siteMeta.lastUpdated} · {tc('visitorCount')}: {siteMeta.visitorCountPlaceholder}
        </p>
      </div>
    </footer>
  );
}