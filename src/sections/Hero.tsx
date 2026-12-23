import { ArrowDown } from 'lucide-react';
import { profile } from '../data/profile';

const orbit = 'M 19.2 470 A 310 116 -14 0 1 620.8 320';
const orbitFront = 'M 620.8 320 A 310 116 -14 0 1 19.2 470';

export function Hero() {
  return (
    <section className="on-dark relative overflow-hidden bg-ink text-white" aria-labelledby="name">
      <div className="wrap relative grid min-h-[calc(100svh-6.5rem)] content-end pb-12 pt-28 lg:content-center lg:pb-16 lg:pt-24">
        {/* Portrait: a disc behind, the photo, and an orbit that passes behind and in front. */}
        <div className="relative mx-auto aspect-[640/760] w-[min(82vw,22rem)] md:w-[32rem] lg:absolute lg:bottom-0 lg:right-[clamp(1rem,3vw,4rem)] lg:w-[min(41vw,37rem,calc((100svh-12rem)*0.84))]">
          <div className="hero-disc absolute left-1/2 top-[7.5%] aspect-square w-[84%] -translate-x-1/2 rounded-full" />
          <svg viewBox="0 0 640 760" className="absolute inset-0 size-full overflow-visible" fill="none" aria-hidden>
            <path d={orbit} pathLength={1} className="orbit" stroke="#86c5ca" strokeWidth="1.5" />
          </svg>
          <img
            src="/portrait-1200.webp"
            srcSet="/portrait-600.webp 600w, /portrait-1200.webp 1200w"
            sizes="(min-width: 1024px) 36vw, 73vw"
            width={1200}
            height={1561}
            alt="Kingsley Anaab in a dark suit and tie"
            fetchPriority="high"
            className="hero-portrait absolute bottom-0 left-1/2 h-auto w-[89%] max-w-none -translate-x-1/2"
          />
          <svg viewBox="0 0 640 760" className="absolute inset-0 size-full overflow-visible" fill="none" aria-hidden>
            <path d={orbitFront} pathLength={1} className="orbit" stroke="#86c5ca" strokeWidth="1.5" />
          </svg>
        </div>

        <div className="relative -mt-16 lg:mt-0 lg:max-w-[62%]">
          <h1 id="name" className="display hero-name rise">
            Kingsley
            <em className="block lg:pl-[0.55em]">Anaab</em>
          </h1>
          <p className="mt-8 max-w-[24ch] text-[clamp(1.45rem,2.3vw,2rem)] font-medium leading-[1.22] lg:mt-10">{profile.headline}</p>
          <p className="mt-4 max-w-[46ch] text-mist">
            {profile.role} at Soko Aerial Robotics in Accra. I design and build web, mobile and desktop products, from the first sketch to the live release.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-5">
            <a href="#work" className="group inline-flex items-center gap-2.5 rounded-full bg-white px-7 py-3.5 font-semibold text-ink transition-colors hover:bg-tide">
              See my projects
              <ArrowDown size={18} aria-hidden className="transition-transform group-hover:translate-y-0.5" />
            </a>
            <a href="#contact" className="link-line font-medium">Contact me</a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer me" className="link-line font-medium">GitHub</a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer me" className="link-line font-medium">LinkedIn</a>
          </div>
        </div>
      </div>
    </section>
  );
}
