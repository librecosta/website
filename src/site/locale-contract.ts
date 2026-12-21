export const locales = {
  zh: { name: '简体中文', abbreviation: '中' },
  en: { name: 'English', abbreviation: 'EN' },
  ja: { name: '日本語', abbreviation: 'JA' },
  de: { name: 'Deutsch', abbreviation: 'DE' },
  fr: { name: 'Français', abbreviation: 'FR' },
  es: { name: 'Español', abbreviation: 'ES' },
} as const;

export type Locale = keyof typeof locales;
export const localeIds = Object.keys(locales) as Locale[];
const sharedPages = ['world', 'works', 'about', 'contact'] as const;
export const servicePages = ['accounts', 'privacy', 'terms'] as const;
export type ServicePage = (typeof servicePages)[number];
export type SitePage = (typeof sharedPages)[number] | ServicePage;

export function isServicePage(page: SitePage): page is ServicePage {
  return servicePages.some(service => service === page);
}

export function sitePages(region: Publication['id']): readonly SitePage[] {
  return region === 'intl' ? [...sharedPages, ...servicePages] : sharedPages;
}

export type Publication = {
  id: 'cn' | 'intl';
  defaultLocale: Locale;
  origin: string | null;
  publishedLocales: readonly Locale[];
};

export function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && Object.hasOwn(locales, value);
}

const segments = {
  cn: { world: 'world', works: 'works', about: '', contact: 'contact' },
  intl: { world: '', works: 'works', about: 'about', contact: 'contact' },
} satisfies Record<Publication['id'], Record<(typeof sharedPages)[number], string>>;

export function homePage(region: Publication['id']) {
  return sharedPages.find(page => segments[region][page] === '')!;
}

export function pagePath(page: SitePage, locale: Locale, publication: Pick<Publication, 'id' | 'defaultLocale'>) {
  if (publication.id === 'cn' && isServicePage(page)) throw new Error(`No CN route for ${page}.`);
  const segment = isServicePage(page) ? page : segments[publication.id][page];
  const parts = [locale === publication.defaultLocale ? '' : locale, segment].filter(Boolean);
  return parts.length ? `/${parts.join('/')}/` : '/';
}
