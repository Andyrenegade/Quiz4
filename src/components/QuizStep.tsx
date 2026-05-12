import type { QuizQuestion } from '../types/quiz';
import OptionCard from './OptionCard';

function QuizStep({
  question,
  answer,
  onSelect,
  validationError,
  onBack,
  onContinue,
  showBack,
}: {
  question: QuizQuestion;
  answer: string | string[] | undefined;
  onSelect: (value: string | string[]) => void;
  validationError?: string;
  onBack?: () => void;
  onContinue: () => void;
  showBack: boolean;
}) {
  const selectedValues = Array.isArray(answer) ? answer : answer ? [answer] : [];

  function handleOptionClick(value: string) {
    if (question.type === 'single') {
      onSelect(value);
      return;
    }

    const current = new Set(selectedValues);
    if (current.has(value)) {
      current.delete(value);
    } else {
      current.add(value);
    }

    onSelect(Array.from(current));
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-[0.24em] text-teal/80">Question</p>
        <h2 className="mt-3 text-2xl font-semibold text-white">{question.question}</h2>
        {question.description ? <p className="mt-3 text-sm leading-7 text-slate-300">{question.description}</p> : null}
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {question.options.map((option) => (
          <OptionCard
            key={option.value}
            label={option.label}
            selected={selectedValues.includes(option.value)}
            onClick={() => handleOptionClick(option.value)}
          />
        ))}
      </div>
      {validationError ? <p className="text-sm text-red mt-1">{validationError}</p> : null}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        {showBack ? (
          <button
            type="button"
            onClick={onBack}
            className="rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            Back
          </button>
        ) : <div />}
        <button
          type="button"
          onClick={onContinue}
          className="rounded-full bg-teal px-5 py-3 text-sm font-semibold text-navy transition hover:bg-teal/90"
        >
          Continue
        </button>
      </div>
    </div>
  );
}

export default QuizStep;
