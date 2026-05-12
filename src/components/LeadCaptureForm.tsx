import { useMemo, useState, type FormEvent } from 'react';
import type { Answers, LeadSubmission, ResultType } from '../types/quiz';
import { submitLead } from '../utils/submitLead';

function LeadCaptureForm({
  answers,
  resultType,
  onComplete,
}: {
  answers: Answers;
  resultType: ResultType;
  onComplete: () => void;
}) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  const isValidEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

  const formErrors = useMemo(() => {
    const next: Record<string, string> = {};
    if (!fullName.trim()) next.fullName = 'Please enter your full name.';
    if (!email.trim() || !isValidEmail(email)) next.email = 'Please enter a valid email.';
    if (!phone.trim()) next.phone = 'Please enter your phone number.';
    return next;
  }, [fullName, email, phone]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (Object.keys(formErrors).length) {
      setErrors(formErrors);
      return;
    }

    setSubmitting(true);
    const data: LeadSubmission = {
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      resultType,
      createdAt: new Date().toISOString(),
      answers,
    };

    await submitLead(data);
    setSubmitting(false);
    onComplete();

    setTimeout(() => {
      window.open(
        'https://resources.renegadeperformance.co.nz/info2026',
        '_blank',
        'noopener,noreferrer',
      );
    }, 5000);
  }

  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm uppercase tracking-[0.24em] text-teal/80">Get the details</p>
        <h3 className="mt-3 text-3xl font-semibold text-white">Send me the details for The Integrated Approach</h3>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300">
          We’ll use your answers to prepare a response that fits your training, recovery and nutrition priorities.
        </p>
      </div>
      <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label className="block text-sm font-semibold text-slate-200" htmlFor="fullName">
            Full name
          </label>
          <input
            id="fullName"
            value={fullName}
            onChange={(event) => {
              setFullName(event.target.value);
              setErrors((prev) => ({ ...prev, fullName: '' }));
            }}
            className="mt-2 w-full rounded-3xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-slate-500 focus:border-teal focus:outline-none focus:ring-4 focus:ring-teal/20"
            placeholder="Your name"
          />
          {errors.fullName ? <p className="mt-2 text-sm text-red">{errors.fullName}</p> : null}
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-200" htmlFor="email">
            Email
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              setErrors((prev) => ({ ...prev, email: '' }));
            }}
            className="mt-2 w-full rounded-3xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-slate-500 focus:border-teal focus:outline-none focus:ring-4 focus:ring-teal/20"
            placeholder="name@example.com"
          />
          {errors.email ? <p className="mt-2 text-sm text-red">{errors.email}</p> : null}
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-200" htmlFor="phone">
            Phone number
          </label>
          <input
            id="phone"
            value={phone}
            onChange={(event) => {
              setPhone(event.target.value);
              setErrors((prev) => ({ ...prev, phone: '' }));
            }}
            className="mt-2 w-full rounded-3xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-slate-500 focus:border-teal focus:outline-none focus:ring-4 focus:ring-teal/20"
            placeholder="123-456-7890"
          />
          {errors.phone ? <p className="mt-2 text-sm text-red">{errors.phone}</p> : null}
        </div>
        <div className="sm:col-span-2">
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex w-full items-center justify-center rounded-full bg-teal px-6 py-4 text-sm font-semibold text-navy transition hover:bg-teal/90 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {submitting ? 'Sending...' : 'Send Me The Details'}
          </button>
        </div>
      </form>
    </div>
  );
}

export default LeadCaptureForm;
