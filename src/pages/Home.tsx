import { About } from '../sections/About';
import { Contact } from '../sections/Contact';
import { Explorations } from '../sections/Explorations';
import { Hero } from '../sections/Hero';
import { Marquee } from '../sections/Marquee';
import { Process } from '../sections/Process';
import { Skills } from '../sections/Skills';
import { Work } from '../sections/Work';

export function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <About />
      <Work />
      <Explorations />
      <Skills />
      <Process />
      <Contact />
    </>
  );
}
