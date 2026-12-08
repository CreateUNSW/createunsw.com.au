import { load } from 'js-yaml';

/** Site-wide settings (was _config.yml). */
export const site = {
  title: 'CREATE UNSW: Build - Learn - Inspire',
  name: 'CREATE UNSW',
  email: 'create@createunsw.com.au',
  salesEmail: 'sales@createunsw.com.au',
  description:
    'A student-led maker club based at UNSW Sydney. CREATE UNSW runs and provides workshops for beginners on electronics, programming, soldering, prototyping and 3D modelling. Weekly sales of electronic components on-campus, including Kits. Hackerspaces and makerspaces. Quadcopters. Funding and support for student projects.',
  githubUsername: 'createunsw',
  facebook: 'https://www.facebook.com/CreateUnsw/',
  instagram: 'https://www.instagram.com/createunsw/',
  linkedin: 'https://www.linkedin.com/company/create-nsw-inc-/',
  youtube: 'https://www.youtube.com/user/createunsw/',
  discord: 'https://web.cse.unsw.edu.au/~apps/discord/create/',
  signup: 'https://member.arc.unsw.edu.au/s/clubdetail?clubid=0016F0000371Vx5QAE',
  unswIlluminate: 'https://www.unswilluminate.com/',
  logo: '/images/logos/logo-color.svg',
  favicon: '/images/logos/favicon-2022.svg',
};

/**
 * YAML data files in src/data (was _data/). Each file is available by name,
 * e.g. data['home-cards'].
 */
const raw = import.meta.glob<string>('../data/*.yml', { query: '?raw', import: 'default', eager: true });

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const data: Record<string, any[]> = Object.fromEntries(
  Object.entries(raw).map(([path, source]) => [
    path.split('/').pop()!.replace(/\.yml$/, ''),
    (load(source) as unknown[]) ?? [],
  ]),
);
