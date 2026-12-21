'use client';

import Link from 'next/link';
import { pagePath, servicePages, type ServicePage } from '@/site/locale-contract';
import { useSiteCopy, useSiteLocale } from '@/site/LocaleProvider';
import styles from './links.module.css';

export function ServiceLinks({ current }: { current?: ServicePage }) {
  const { locale, publication } = useSiteLocale();
  const { services } = useSiteCopy();
  return <nav className={styles.links} aria-label={services.links}>
    {servicePages.filter(page => page !== current).map(page =>
      <Link key={page} href={pagePath(page, locale, publication)} prefetch={false}>{services[page].title}</Link>
    )}
  </nav>;
}
