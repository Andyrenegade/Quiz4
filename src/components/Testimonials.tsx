import { testimonials } from '../data/testimonials';

function Testimonials() {
  return (
    <div className="rounded-[32px] border border-white/10 bg-white/5 p-6 shadow-soft sm:p-10">
      <div className="space-y-4">
        <p className="text-sm uppercase tracking-[0.24em] text-teal/80">Testimonials</p>
        <h2 className="text-3xl font-semibold text-white">Athletes who found clarity, consistency and progress.</h2>
      </div>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {testimonials.map((item) => (
          <article key={item.name} className="rounded-[28px] border border-white/10 bg-navy/90 p-5 text-slate-300 shadow-[0_20px_40px_rgba(9,12,35,0.16)]">
            <div className="flex items-center gap-2 text-teal">
              <span className="text-sm font-semibold">★★★★★</span>
            </div>
            <p className="mt-5 text-sm leading-7">“{item.quote}”</p>
            <p className="mt-5 font-semibold text-white">{item.name}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

export default Testimonials;
