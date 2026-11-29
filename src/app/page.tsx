import type { Metadata } from 'next';
import {
  Hero,
  Capabilities,
  RecentWork,
  Experience,
  Recommendations,
  Writing,
  Log,
  HowIWork,
  Reveal
} from '@/components';

export const metadata: Metadata = {
  alternates: { canonical: '/' }
};

const Home = () => (
  <>
    <Hero />
    <Reveal>
      <RecentWork />
    </Reveal>
    <Reveal>
      <Capabilities />
    </Reveal>
    <Reveal>
      <Experience />
    </Reveal>
    <Reveal>
      <Recommendations />
    </Reveal>
    <Reveal>
      <Writing />
    </Reveal>
    <Reveal>
      <Log />
    </Reveal>
    <Reveal>
      <HowIWork />
    </Reveal>
  </>
);

export default Home;
