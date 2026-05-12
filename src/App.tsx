import { useRef, useState } from 'react';
import QuizFunnel from './components/QuizFunnel';
import Testimonials from './components/Testimonials';
import TrustBanner from './components/TrustBanner';

function App() {
  const quizRef = useRef<HTMLDivElement | null>(null);
  const [started, setStarted] = useState(false);

  function handleStart() {
    setStarted(true);
    quizRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  return (
    <div className="min-h-screen flex flex-col text-white">
      <TrustBanner />
      <div className="flex-1 px-4 pb-20 pt-10 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <header className="rounded-[32px] border border-white/10 bg-white/5 p-8 shadow-soft backdrop-blur-sm sm:p-12">
          <div className="max-w-3xl">
            <span className="inline-flex rounded-full border border-teal/20 bg-teal/10 px-3 py-1 text-sm font-semibold uppercase tracking-[0.24em] text-teal">
              Built for CrossFit, Hyrox & functional fitness
            </span>
            <h1 className="mt-8 text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl">
              Find Out What’s Really Holding Back Your CrossFit Progress
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
              Take this 2-minute assessment and we’ll show you the biggest gap between where you are now and where you want to be — whether your goal is dropping body fat, building muscle, or performing better in the gym.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={handleStart}
                className="inline-flex items-center justify-center rounded-full bg-teal px-6 py-4 text-base font-semibold text-navy transition hover:bg-teal/90 focus:outline-none focus:ring-4 focus:ring-teal/30"
              >
                Start The Assessment
              </button>
            </div>
          </div>
        </header>
        <main ref={quizRef} className="mt-12">
          <QuizFunnel started={started} />
        </main>
        <section className="mt-20">
          <Testimonials />
        </section>
      </div>
      </div>
    </div>
  );
}

export default App;
