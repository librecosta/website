import { ServiceFrame } from '@/components/service/ServiceFrame';
import { ServiceLinks } from '@/components/service/ServiceLinks';
import styles from '@/components/service/service.module.css';
import { siteCopy } from '../content';
import { serviceCopy } from '../copy/services';
import type { ServicePage } from '../locale-contract';
import { operator } from '../operator';
import { sitePage } from '../site-page';

export function servicePage(page: ServicePage) {
  return sitePage(page, siteCopy.en.services[page].title, locale => {
    const { services, about } = siteCopy[locale];
    const { title, description } = services[page];
    const date = page === 'accounts' ? null : operator.effectiveDates[page];
    return <ServiceFrame page={page}>
      <main className={styles.reader}>
        <div className={styles.summary}>
          <h1>{title}</h1>
          <p>{description}</p>
          {date && <p>{services.effective} <time dateTime={date}>
            {new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(date))}
          </time></p>}
          {page === 'accounts' && <a className={styles.manage} href={operator.accountUrl}>
            {services.manage}<span aria-hidden="true">↗</span>
          </a>}
          <ServiceLinks current={page} />
          <address>
            {about.profile.operator} <span>{about.profile.company}</span><br />
            <a href={`mailto:${operator.email}`}>{operator.email}</a>
          </address>
        </div>
        <div className={styles.body}>
          {serviceCopy[locale][page].map(([heading, ...paragraphs]) =>
            <section key={heading}>
              <h2>{heading}</h2>
              {paragraphs.map(text => <p key={text}>{text}</p>)}
            </section>
          )}
        </div>
      </main>
    </ServiceFrame>;
  });
}
