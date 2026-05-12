function DisqualificationScreen({ onRestart }: { onRestart: () => void }) {
  return (
    <div className="rounded-[32px] border border-white/10 bg-white/5 p-8 text-center shadow-soft sm:p-12">
      <p className="text-sm uppercase tracking-[0.24em] text-teal/80">Not the right fit</p>
      <h2 className="mt-3 text-3xl font-semibold text-white">This probably isn’t the right fit right now.</h2>
      <p className="mt-4 max-w-2xl mx-auto text-sm leading-7 text-slate-300">
        The Integrated Approach is built specifically for people doing CrossFit, Hyrox or functional fitness-style training. If that changes in future, come back and take the assessment again.
      </p>
      <button
        type="button"
        onClick={onRestart}
        className="mt-8 rounded-full bg-teal px-6 py-3 text-sm font-semibold text-navy transition hover:bg-teal/90"
      >
        Back to start
      </button>
    </div>
  );
}

export default DisqualificationScreen;
