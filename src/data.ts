export type Section = { id: string; title: string; subtitle: string; group: string; icon: string };
export const sections: Section[] = [
  { id: 'home', title: 'My Room', subtitle: 'A little progress, every day', group: 'You', icon: 'home' },
  { id: 'goals', title: 'My Goals', subtitle: 'Plan & track', group: 'You', icon: 'target' },
  { id: 'achievements', title: 'Achievements', subtitle: 'Milestones', group: 'You', icon: 'award' },
  { id: 'settings', title: 'Settings', subtitle: 'Preferences', group: 'You', icon: 'settings' },
  { id: 'ielts', title: 'IELTS Academy', subtitle: 'Band 7+', group: 'Learn', icon: 'book' },
  { id: 'library', title: 'English Library', subtitle: 'Grammar & more', group: 'Learn', icon: 'library' },
  { id: 'pronunciation', title: 'Pronunciation', subtitle: 'Sounds & stress', group: 'Learn', icon: 'mic' },
  { id: 'writing', title: 'Writing Academy', subtitle: 'Write clearly', group: 'Learn', icon: 'pen' },
  { id: 'conversation', title: 'Conversation Café', subtitle: 'Speak naturally', group: 'Learn', icon: 'message' },
  { id: 'business', title: 'Business English', subtitle: 'Work & communicate', group: 'Learn', icon: 'briefcase' },
  { id: 'listening', title: 'Listening Lounge', subtitle: 'Listen & learn', group: 'Learn', icon: 'headphones' },
  { id: 'reading', title: 'Reading Academy', subtitle: 'Read & understand', group: 'Learn', icon: 'bookopen' },
  { id: 'vocabulary', title: 'Vocabulary Garden', subtitle: 'Words & expressions', group: 'Learn', icon: 'flower' },
  { id: 'tests', title: 'Matcha Test Room', subtitle: 'Practice & excel', group: 'Practice', icon: 'clipboard' },
  { id: 'wheel', title: 'Topic Wheel', subtitle: 'Spin & explore', group: 'Practice', icon: 'sparkles' },
  { id: 'inbox', title: 'My Learning Inbox', subtitle: 'Imported content', group: 'Practice', icon: 'inbox' },
  { id: 'studio', title: 'Sticker Studio', subtitle: 'Create', group: 'Create & Collect', icon: 'scissors' },
  { id: 'stickers', title: 'Sticker Book', subtitle: 'Collect', group: 'Create & Collect', icon: 'sticker' },
  { id: 'shop', title: 'Shop', subtitle: 'Spend coins', group: 'Create & Collect', icon: 'shopping' },
  { id: 'wardrobe', title: 'Wardrobe', subtitle: 'Dress up', group: 'Create & Collect', icon: 'shirt' }
];
export const studyCards = [
  { title: 'Grammar Garden', category: 'Grammar', level: 'Intermediate', time: '12 min', color: 'sage', symbol: 'G', status: 'Demo lesson' },
  { title: 'Everyday expressions', category: 'Conversation', level: 'Upper Intermediate', time: '8 min', color: 'peach', symbol: 'C', status: 'Demo practice' },
  { title: 'Reading for main ideas', category: 'Reading', level: 'Intermediate', time: '15 min', color: 'pink', symbol: 'R', status: 'Demo activity' },
  { title: 'Academic vocabulary', category: 'Vocabulary', level: 'Advanced', time: '10 min', color: 'lavender', symbol: 'V', status: 'Demo set' }
];
export const testGroups = [
  { name: 'Writing', icon: 'pen', color: 'pink', items: ['Essay Writing','Report Writing','Letters','Graphs and Charts','Business Emails','Paraphrasing'] },
  { name: 'Reading', icon: 'bookopen', color: 'sage', items: ['Multiple Choice','True / False / Not Given','Matching Headings','Sentence Completion','Reading Comprehension'] },
  { name: 'Listening', icon: 'headphones', color: 'peach', items: ['Conversations','Academic Lectures','Note Completion','Multiple Choice','Map Labelling'] },
  { name: 'Speaking', icon: 'message', color: 'lavender', items: ['IELTS Part 1','IELTS Part 2','IELTS Part 3','Daily Conversations','Business Discussions','Describe a Situation','Opinion Questions'] },
  { name: 'Grammar & Vocabulary', icon: 'flower', color: 'cream', items: ['Grammar Correction','Sentence Building','Advanced Synonyms','Collocations','Word Formation','Error Detection'] }
];
export const demoQuestions = [
  { question: 'Choose the sentence that is grammatically correct.', answers: ['She have studied English for two years.','She has studied English for two years.','She studied English since two years.'], correct: 1, explanation: 'Use the present perfect with “for” to describe a situation continuing to the present.' },
  { question: 'Complete the sentence: If I _____ more time, I would join the study group.', answers: ['have','had','will have'], correct: 1, explanation: 'The second conditional uses “if + past simple” for an unreal or imagined situation.' },
  { question: 'Which phrase is the most natural way to ask for clarification politely?', answers: ['Say again this.','Could you explain what you mean?','What you are saying?'], correct: 1, explanation: '“Could you explain what you mean?” is a polite and natural request for clarification.' }
];
export const scenarios = [
  { title: 'Ordering at a café', category: 'Everyday', level: 'Beginner', turns: [['Barista','Hi there! What can I get for you?'],['You','Could I have a matcha latte, please?'],['Barista','Of course. Would you like that hot or iced?']], expressions: ['Could I have…?','Would you like…?','That’s all, thank you.'], words: ['iced','oat milk','to go'] },
  { title: 'Meeting a classmate', category: 'University', level: 'Intermediate', turns: [['Maya','Have you started the research project yet?'],['You','I’ve gathered a few sources, but I’m still choosing a topic.'],['Maya','Maybe we could compare ideas after class.']], expressions: ['I’m still deciding…','Would you be available to…?','That sounds like a plan.'], words: ['gather sources','compare ideas','deadline'] },
  { title: 'Sharing an idea in a meeting', category: 'Workplace', level: 'Upper Intermediate', turns: [['Sam','We need a fresh idea for the launch. Any thoughts?'],['You','One option would be to start with a small pilot.'],['Sam','That could help us test the response first.']], expressions: ['One option would be…','From my perspective…','Could we explore…?'], words: ['pilot','launch','response'] },
  { title: 'Asking for directions', category: 'Travel', level: 'Beginner', turns: [['You','Excuse me, is there a train station nearby?'],['Local','Yes. Walk straight ahead and turn left at the lights.'],['You','Thank you. Is it far on foot?']], expressions: ['Excuse me, could you tell me…?','Turn left at…','Is it within walking distance?'], words: ['nearby','straight ahead','on foot'] }
];
export const wheelTopics = ['A place you would love to visit','A skill worth learning','How cities might change','A memorable meal','The role of technology in education','A small habit that makes a difference','What makes a good teammate','A book that changed your perspective'];
