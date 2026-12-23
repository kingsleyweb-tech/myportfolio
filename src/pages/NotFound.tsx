import { Link } from 'react-router-dom';

export function NotFound() {
  return (
    <section className="wrap grid min-h-[80svh] content-center py-32">
      <h1 className="display text-[clamp(3rem,8vw,6.5rem)]">This page <em>isn’t here</em></h1>
      <p className="mt-6 text-[1.15rem] text-slate">The link may be old, or the address may have a typo.</p>
      <p className="mt-8"><Link to="/" className="link-line font-medium text-teal">Go to the home page</Link></p>
    </section>
  );
}
