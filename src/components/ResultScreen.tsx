import type { ResultType } from '../types/quiz';

function ResultScreen({
  resultType,
  resultCopy,
  personalizedText,
  onNext,
}: {
  resultType: ResultType;
  resultCopy: { headline: string; body: string; gap: string; bridge: string };
  personalizedText: string;
  onNext: () => void;
}) {
  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm uppercase tracking-[0.24em] text-teal/80">Results</p>
        <h3 className="mt-3 text-3xl font-semibold text-white">{resultCopy.headline}</h3>
        <p className="mt-4 text-sm leading-7 text-slate-300">{resultCopy.body}</p>
      </div>
      <div className="space-y-5 rounded-[28px] border border-white/10 bg-navy/90 p-6 text-sm text-slate-300">
        <div>
          <p className="font-semibold text-white">What we see</p>
          <p className="mt-2">{resultCopy.gap}</p>
        </div>
        <div>
          <p className="font-semibold text-white">What this means for you</p>
          <p className="mt-2">{personalizedText}</p>
        </div>
        <div>
          <p className="font-semibold text-white">How we help</p>
          <p className="mt-2">{resultCopy.bridge}</p>
        </div>
      </div>
      <button
        type="button"
        className="rounded-full bg-teal px-6 py-3 text-sm font-semibold text-navy transition hover:bg-teal/90"
        onClick={onNext}
      >
        See the recommendation
      </button>
    </div>
  );
}

export default ResultScreen;
