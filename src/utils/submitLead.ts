import type { LeadSubmission } from '../types/quiz';

export async function submitLead(data: LeadSubmission) {
  console.log('Lead submission:', data);

  // GoHighLevel webhook integration
  const goHighLevelData = {
    firstName: data.fullName.split(' ')[0] || '',
    lastName: data.fullName.split(' ').slice(1).join(' ') || '',
    email: data.email,
    phone: data.phone,
    tags: [data.resultType.replace('_', ' ').toUpperCase()],
    customFields: {
      'quiz_training_type': data.answers.trainingType,
      'quiz_training_context': data.answers.trainingContext,
      'quiz_primary_goal': data.answers.primaryGoal,
      'quiz_fat_loss_gap': data.answers.fatLossGap || '',
      'quiz_performance_gap': data.answers.performanceGap || '',
      'quiz_barriers': data.answers.barriers.join(', '),
      'quiz_support_needs': data.answers.supportNeeds.join(', '),
      'quiz_skill_priorities': data.answers.skillPriorities.join(', '),
      'quiz_result_type': data.resultType,
      'quiz_completed_at': data.createdAt,
    },
  };

  try {
    const response = await fetch('https://services.leadconnectorhq.com/hooks/qgAB0wYM2CqX5MRsmPX1/webhook-trigger/b615acb9-c55f-4a60-981d-86ba01199154', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(goHighLevelData),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    console.log('Lead successfully sent to GoHighLevel');
  } catch (error) {
    console.error('Failed to send lead to GoHighLevel:', error);
    // You might want to implement retry logic or fallback here
  }
}
