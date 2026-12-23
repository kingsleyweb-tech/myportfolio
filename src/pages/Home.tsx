import { About } from '../sections/About';
import { Contact } from '../sections/Contact';
import { Explorations } from '../sections/Explorations';
import { Hero } from '../sections/Hero';
import { Process } from '../sections/Process';
import { Skills } from '../sections/Skills';
import { Work } from '../sections/Work';

export function Home() {
  return (
    <>
      <Hero />
      <Work />
      <Explorations />
      <About />
      <Skills />
      <Process />
      <Contact />
    </>
  );
}
