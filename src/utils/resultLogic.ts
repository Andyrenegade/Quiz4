import type { Answers, ResultType } from '../types/quiz';

export function getResultType(answers: Answers): ResultType {
  if (answers.primaryGoal === 'fat_loss') {
    return 'fat_loss';
  }

  if (answers.primaryGoal === 'muscle') {
    return 'muscle';
  }

  return 'performance';
}

export function getResultCopy(resultType: ResultType) {
  const copy = {
    fat_loss: {
      headline: 'Your biggest gap is likely nutrition structure, not effort.',
      body:
        'Based on your answers, you’re already putting effort into your training — but your nutrition may not be aligned with the outcome you want. If your goal is to feel leaner while still training hard, simply eating less or jumping between random diets can backfire. You need the right intake, the right structure, and enough fuel to keep performing.',
      gap:
        'The likely gap is that your food, training, recovery and accountability are not working together yet. That can make fat loss feel harder than it needs to be, especially when you’re doing demanding CrossFit or Hyrox-style training.',
      bridge: 'This is exactly what The Integrated Approach is designed to fix.',
    },
    performance: {
      headline: 'Your biggest gap is likely fueling and recovery.',
      body:
        'Based on your answers, you want more energy, better sessions, and more consistent performance. The issue may not be your work ethic — it may be that your body is not being fueled and recovered properly for the amount and intensity of training you’re doing.',
      gap:
        'When nutrition is not matched to your training, it can show up as hitting walls in workouts, inconsistent energy, poor recovery, slow progress, or feeling drained after sessions. More training is not always the answer. Often, the missing piece is learning how to eat and recover in a way that supports performance.',
      bridge: 'This is exactly where The Integrated Approach can help.',
    },
    muscle: {
      headline: 'Your biggest gap is likely eating enough of the right things consistently.',
      body:
        'Based on your answers, your goal is to build more muscle and feel stronger. For CrossFit and Hyrox-style athletes, that usually requires more than just training hard. You need enough food, enough protein, proper fueling, recovery, and a clear system that helps you stay consistent.',
      gap:
        'If your nutrition is inconsistent or not matched to your training, it becomes much harder to build muscle, recover well, and progress in strength or skills. The goal is not to eat randomly or force-feed. It’s to have a simple structure that supports your training and your body composition goal.',
      bridge: 'That’s what The Integrated Approach is built for.',
    },
  };

  return copy[resultType];
}

const skillLabels: Record<string, string> = {
  pullups: 'pull-ups',
  ctb_pullups: 'chest-to-bar pull-ups',
  bar_muscleups: 'bar muscle-ups',
  ring_muscleups: 'ring muscle-ups',
  toes_to_bar: 'toes-to-bar',
  hspu: 'handstand push-ups',
  handstand_walking: 'handstand walking',
  snatch: 'snatch',
  clean: 'clean',
  jerk: 'jerk',
  squat_strength: 'squat strength',
  deadlift_strength: 'deadlift strength',
  pressing_strength: 'pressing strength',
  engine: 'engine / conditioning',
  gymnastics: 'gymnastics confidence',
  not_focused: 'not focused on specific skills right now',
};

export function buildPersonalizedSummary(answers: Answers) {
  const barrierLabels = answers.barriers.slice(0, 3).map((value) => mapBarrier(value));
  const supportLabels = answers.supportNeeds.slice(0, 3).map((value) => mapSupportNeed(value));
  const skillLabelsSelected = answers.skillPriorities
    .filter((value) => value !== 'not_focused')
    .slice(0, 1)
    .map((value) => skillLabels[value] ?? value);

  const barrierText = barrierLabels.length ? humanList(barrierLabels) : 'the challenges you selected';
  const supportText = supportLabels.length ? humanList(supportLabels) : 'the support you need most';

  let sentence = `You mentioned that you’re being held back by ${barrierText}, and that you’d benefit most from ${supportText}. That points to a simple issue: your nutrition, training support, and accountability need to be better aligned.`;

  if (skillLabelsSelected.length) {
    sentence += ` You also said improving ${skillLabelsSelected[0]} matters to you, so your nutrition and recovery need to support that goal too.`;
  }

  return sentence;
}

function humanList(items: string[]) {
  if (items.length === 1) return items[0];
  if (items.length === 2) return `${items[0]} and ${items[1]}`;
  return `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`;
}

function mapBarrier(value: string) {
  return {
    unsure_eating: 'not knowing how much to eat',
    inconsistent_food: 'being inconsistent with food',
    weekend_falloff: 'falling off on weekends',
    poor_fueling: 'not fueling properly around training',
    under_recovered: 'feeling tired, sore, or under-recovered',
    cravings: 'struggling with cravings or overeating',
    no_plan: 'not having a clear plan',
    no_followthrough: 'knowing what to do but not following through',
    too_busy: 'needing something simpler for your schedule',
    not_connected: 'training and nutrition not feeling connected',
    diets_didnt_stick: 'trying diets that didn’t stick',
  }[value] ?? value;
}

function mapSupportNeed(value: string) {
  return {
    clear_plan: 'a clear nutrition plan',
    focus_help: 'someone telling you what to focus on',
    accountability: 'accountability and check-ins',
    fueling_help: 'help knowing what to eat around training',
    consistency: 'support with consistency',
    recovery_support: 'help with recovery and energy',
    system_fit: 'a system that fits your life',
    mindset: 'mindset support',
    specialist_guidance: 'guidance from someone who understands CrossFit / Hyrox',
    accessory_work: 'training extras to target weaknesses',
  }[value] ?? value;
}
