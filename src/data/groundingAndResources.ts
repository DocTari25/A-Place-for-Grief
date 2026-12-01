import type {GroundingStep, MessageTemplate} from '../types/grief';

export const GROUNDING_STEPS: GroundingStep[] = [
  {
    number: '01',
    title: 'Notice where you are',
    description: 'Feel your feet on the floor and name a few things you can see.',
  },
  {
    number: '02',
    title: 'Make room for what is here',
    description: 'Ask: “What is present right now?” It is also okay not to know.',
  },
  {
    number: '03',
    title: 'Choose one kind next step',
    description: 'Water, rest, a message to someone safe, or professional support all count.',
  },
];

export const LOW_ENERGY_MESSAGE_TEMPLATES: MessageTemplate[] = [
  {
    id: 'check-in',
    label: 'Ask for a quiet check-in',
    message: 'Today feels heavy. Could you check in with me tonight? No need to fix anything.',
  },
  {
    id: 'sit-with-me',
    label: 'Ask someone to simply sit with you',
    message: 'I do not have much energy to talk, but could you sit with me for 20 minutes today?',
  },
  {
    id: 'practical-help',
    label: 'Ask for one practical errand',
    message: 'Decision-making is hard right now. Could you help me with one meal or errand this week?',
  },
  {
    id: 'safety-help',
    label: 'Tell someone when safety feels hard',
    message: 'I am not safe alone right now. Please call me or stay with me while I reach support.',
  },
];

export const HOPE_WEBSITE_URL = 'https://hopeblc.com/';

export const NEVADA_DISCLOSURE =
  'HOPE Bereavement Care & Legacy Consulting, Inc. offers bereavement-focused supportive counseling and education through a trained bereavement counselor operating under a ministerial exemption in Nevada, as described by the counselor.';
