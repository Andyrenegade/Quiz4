function OptionCard({
  label,
  selected,
  onClick,
}: {
  label: string;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-3xl border px-5 py-5 text-left transition focus:outline-none focus:ring-4 focus:ring-teal/30 ${
        selected
          ? 'border-teal bg-teal/10 text-white shadow-[0_12px_32px_rgba(103,197,197,0.18)]'
          : 'border-white/10 bg-white/5 text-slate-300 hover:border-teal/40 hover:bg-white/10'
      }`}
    >
      <span className="block text-sm font-semibold leading-6">{label}</span>
    </button>
  );
}

export default OptionCard;
