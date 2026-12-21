'use client';

import type { ReactNode } from 'react';
import { useReducedMotion } from 'motion/react';
import type { ServicePage } from '@/site/locale-contract';
import { WorkshopFrame } from '../WorkshopFrame';
import styles from './service.module.css';

export function ServiceFrame({ page, children }: { page: ServicePage; children: ReactNode }) {
  const reduced = useReducedMotion() === true;
  return <WorkshopFrame className={styles.frame} route={page} reduced={reduced}>{children}</WorkshopFrame>;
}
