import { motion, AnimatePresence } from 'framer-motion';
import { useMemo, useState } from 'react';
import type { Answers, ResultType } from '../types/quiz';
import { quizQuestions } from '../data/quizQuestions';
import { getResultCopy, getResultType, buildPersonalizedSummary } from '../utils/resultLogic';
import QuizStep from './QuizStep';
import ProgressBar from './ProgressBar';
import ResultScreen from './ResultScreen';
import DisqualificationScreen from './DisqualificationScreen';
import LeadCaptureForm from './LeadCaptureForm';
import ThankYouScreen from './ThankYouScreen';

const initialAnswers: Answers = {
  trainingType: '',
  trainingContext: '',
  primaryGoal: '',
  fatLossGap: undefined,
  performanceGap: undefined,
  barriers: [],
  supportNeeds: [],
  skillPriorities: [],
};

type FunnelScreen = 'quiz' | 'result' | 'recommendation' | 'form' | 'thankYou' | 'disqualified';

function QuizFunnel({ started }: { started: boolean }) {
  const [answers, setAnswers] = useState<Answers>(initialAnswers);
  const [currentStepId, setCurrentStepId] = useState('trainingType');
  const [screen, setScreen] = useState<FunnelScreen>('quiz');
  const [validationError, setValidationError] = useState('');
  const [resultType, setResultType] = useState<ResultType | null>(null);

  const activeSteps = useMemo(() => {
    const steps = ['trainingType', 'trainingContext', 'primaryGoal'];
    if (answers.primaryGoal === 'fat_loss') {
      steps.push('fatLossGap');
    }
    if (answers.primaryGoal === 'performance' || answers.primaryGoal === 'energy_confidence') {
      steps.push('performanceGap');
    }
    steps.push('barriers', 'supportNeeds', 'skillPriorities');
    return steps;
  }, [answers.primaryGoal]);

  const currentStepIndex = activeSteps.indexOf(currentStepId);
  const currentQuestion = quizQuestions[currentStepId];
  const progress = activeSteps.length > 0 ? (currentStepIndex + 1) / activeSteps.length : 0;

  function updateAnswer(questionId: string, value: string | string[]) {
    setValidationError('');
    setAnswers((prev) => ({
      ...prev,
      [questionId]: value,
    }));
  }

  function getNextStep() {
    const currentIndex = activeSteps.indexOf(currentStepId);
    if (currentIndex === -1) return null;
    return activeSteps[currentIndex + 1] ?? null;
  }

  function handleBack() {
    if (currentStepIndex > 0) {
      setCurrentStepId(activeSteps[currentStepIndex - 1]);
      setValidationError('');
    }
  }

  function handleContinue() {
    const answer = answers[currentStepId as keyof Answers];
    if (!answer || (Array.isArray(answer) && answer.length === 0)) {
      setValidationError('Please select at least one option to continue.');
      return;
    }

    if (currentStepId === 'trainingType' && answer === 'no') {
      setScreen('disqualified');
      return;
    }

    if (currentStepId === 'skillPriorities' && Array.isArray(answer) && answer.length > 3) {
      setValidationError('Choose your top 3 priorities for now. We’ll keep this focused.');
      return;
    }

    const nextStep = getNextStep();
    if (nextStep) {
      setCurrentStepId(nextStep);
      return;
    }

    const finalResultType = getResultType(answers);
    setResultType(finalResultType);
    setScreen('result');
  }

  function handleStartQuiz() {
    setScreen('quiz');
  }

  function handleRecommend(yes: boolean) {
    if (yes) {
      setScreen('form');
    } else {
      setScreen('recommendation');
    }
  }

  function handleFormSubmit() {
    setScreen('thankYou');
  }

  return (
    <div className="space-y-12">
      <section className="rounded-[32px] border border-white/10 bg-white/5 p-6 shadow-soft sm:p-10">
        <div className="space-y-4">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.25em] text-teal/80">Assessment funnel</p>
              <h2 className="mt-2 text-2xl font-semibold text-white sm:text-3xl">
                Take the quiz to see where your next gain is.
              </h2>
            </div>
            <button
              type="button"
              onClick={handleStartQuiz}
              className="inline-flex items-center justify-center rounded-full bg-red px-5 py-3 text-sm font-semibold text-white transition hover:bg-red/90 focus:outline-none focus:ring-4 focus:ring-red/30"
            >
              Restart assessment
            </button>
          </div>
          <p className="max-w-2xl text-sm leading-6 text-slate-300">
            The quiz is designed for athletes who want a clear, practical plan that links nutrition, recovery and accountability to their training.
          </p>
        </div>
      </section>

      <AnimatePresence mode="wait">
        {screen === 'quiz' && (
          <motion.section
            key="quiz"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -24 }}
            className="rounded-[32px] border border-white/10 bg-white/5 p-6 shadow-soft sm:p-10"
          >
            <ProgressBar progress={progress} current={currentStepIndex + 1} total={activeSteps.length} />
            <QuizStep
              question={currentQuestion}
              answer={answers[currentStepId as keyof Answers]}
              onSelect={(value) => updateAnswer(currentStepId, value)}
              validationError={validationError}
              onBack={currentStepIndex > 0 ? handleBack : undefined}
              onContinue={handleContinue}
              showBack={currentStepIndex > 0}
            />
          </motion.section>
        )}

        {screen === 'disqualified' && (
          <motion.section
            key="disqualified"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -24 }}
          >
            <DisqualificationScreen onRestart={() => setScreen('quiz')} />
          </motion.section>
        )}

        {screen === 'result' && resultType && (
          <motion.section
            key="result"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -24 }}
            className="rounded-[32px] border border-white/10 bg-white/5 p-6 shadow-soft sm:p-10"
          >
            <ResultScreen
              resultType={resultType}
              resultCopy={getResultCopy(resultType)}
              personalizedText={buildPersonalizedSummary(answers)}
              onNext={() => setScreen('recommendation')}
            />
          </motion.section>
        )}

        {screen === 'recommendation' && (
          <motion.section
            key="recommendation"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -24 }}
            className="rounded-[32px] border border-white/10 bg-white/5 p-6 shadow-soft sm:p-10"
          >
            <div className="space-y-6">
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-teal/80">Recommendation</p>
                <h3 className="mt-3 text-2xl font-semibold text-white">The Integrated Approach is built for this.</h3>
              </div>
              <div className="grid gap-6 lg:grid-cols-[1.4fr_0.6fr]">
                <div className="space-y-4 text-slate-300">
                  <p>
                    The Integrated Approach is Renegade Performance’s nutrition coaching program for CrossFit, Hyrox and functional fitness athletes. It helps you eat in line with your goal, fuel your training properly, recover better, and build a system you can actually stick to.
                  </p>
                  <p className="font-semibold text-white">You do not need another fad diet. You need an integrated plan.</p>
                  <ul className="space-y-3 text-sm leading-7 text-slate-300">
                    <li>• Align your nutrition intake with your goal</li>
                    <li>• Fuel training so you can progress in strength, fitness and skills</li>
                    <li>• Improve recovery so you are not constantly tired, sore or flat</li>
                    <li>• Build a simple system that fits your life</li>
                    <li>• Get accountability through check-ins and coach support</li>
                    <li>• Access free accessory work for strength, gymnastics and engine development</li>
                    <li>• Build the mindset and consistency needed to follow through</li>
                  </ul>
                </div>
                <div className="space-y-5 rounded-3xl border border-white/10 bg-navy/90 p-6 text-sm text-slate-300">
                  <p className="font-semibold text-white">Want us to send you the details?</p>
                  <div className="grid gap-3">
                    <button
                      type="button"
                      onClick={() => handleRecommend(true)}
                      className="rounded-full bg-teal px-4 py-3 text-sm font-semibold text-navy transition hover:bg-teal/90"
                    >
                      Yes, send me the details
                    </button>
                    <button
                      type="button"
                      onClick={() => handleRecommend(false)}
                      className="rounded-full border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                    >
                      Not right now
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.section>
        )}

        {screen === 'form' && (
          <motion.section
            key="form"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -24 }}
            className="rounded-[32px] border border-white/10 bg-white/5 p-6 shadow-soft sm:p-10"
          >
            <LeadCaptureForm answers={answers} resultType={resultType ?? 'performance'} onComplete={handleFormSubmit} />
          </motion.section>
        )}

        {screen === 'thankYou' && (
          <motion.section
            key="thankYou"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -24 }}
          >
            <ThankYouScreen infoUrl="https://resources.renegadeperformance.co.nz/info2026" />
          </motion.section>
        )}
      </AnimatePresence>
    </div>
  );
}

export default QuizFunnel;
