import type { Locale, ServicePage } from '../../locale-contract.ts';
import { en } from './en.ts';
import { zh } from './zh.ts';
import { ja } from './ja.ts';
import { de } from './de.ts';
import { fr } from './fr.ts';
import { es } from './es.ts';

type Section = readonly [heading: string, paragraph: string, ...more: string[]];
export type ServiceCopy = Record<ServicePage, readonly [Section, ...Section[]]>;

// Long-form copy stays in the static renderer, outside the shared client provider.
export const serviceCopy: Record<Locale, ServiceCopy> = { en, zh, ja, de, fr, es };
