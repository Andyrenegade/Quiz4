function ThankYouScreen({ infoUrl }: { infoUrl?: string }) {
  return (
    <div className="rounded-[32px] border border-white/10 bg-white/5 p-8 text-center shadow-soft sm:p-12">
      <p className="text-sm uppercase tracking-[0.24em] text-teal/80">Thank you</p>
      <h2 className="mt-3 text-3xl font-semibold text-white">You’re all set.</h2>
      <p className="mt-4 max-w-2xl mx-auto text-sm leading-7 text-slate-300">
        We’ve got your answers. Someone from Renegade Performance will be in touch with the details and next steps.
      </p>
      <p className="mt-4 max-w-2xl mx-auto text-sm leading-7 text-slate-300">
        We’ll email you the details, and the info page will open in a new window in about 5 seconds.
      </p>
      {infoUrl ? (
        <p className="mt-2 text-sm text-slate-400">
          If it doesn’t open automatically, <a className="font-semibold text-teal hover:text-teal/80" href={infoUrl} target="_blank" rel="noreferrer">
            click here
          </a>.
        </p>
      ) : (
        <p className="mt-2 text-sm text-slate-400">Keep an eye on your messages — we’ll use your answers to point you in the right direction.</p>
      )}
    </div>
  );
}

export default ThankYouScreen;
