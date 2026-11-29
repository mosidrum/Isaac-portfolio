import type { Recommendation } from './types';

/**
 * Quoted word for word from LinkedIn (Profile → Recommendations → Received).
 * Do not edit wording. Leave the array empty to hide the section.
 */
export const recommendations: Recommendation[] = [
  {
    name: 'Tamoor Saeed',
    title: 'Software Developer',
    context: 'Teammate at Microverse',
    date: '2023-06',
    quote:
      'Isaac Ayodele is an exceptional software developer whom I had the pleasure of meeting during my time at Microverse. We had the opportunity to collaborate on a project, and I must say, he was an outstanding teammate. Isaac consistently exhibited acts of kindness and support towards his fellow partners. His unwavering commitment and determination were evident throughout our collaboration, as he continuously strived for excellence.'
  },
  {
    name: 'Yashodhi Chathurangi',
    title: 'Senior Platform Engineer, CarePlan AI',
    context: 'Worked on the same team',
    date: '2023-06',
    quote:
      "I wholeheartedly recommend Isacc as a virtual collaborative partner. Their exceptional teamwork skills and dedication make them an invaluable asset to any project. Isacc consistently delivers high-quality work efficiently and effectively, ensuring tasks are completed to the highest standard and within deadlines. They excel at handling blockers and problem-solving, bringing a proactive mindset that keeps projects on track. Moreover, Isacc's friendly personality fosters a positive and inclusive work environment, enhancing team cohesion and communication. For a successful and enjoyable collaborative experience, I highly endorse Isacc as a trusted partner."
  },
  {
    name: 'Ali Shah Safdari',
    title: 'Full-stack developer',
    context: 'Teammate at Microverse',
    date: '2023-06',
    quote:
      'Isaac Ayodele is the right person to have around when it comes to building a great project. He already has good experience related to programming so when I had to work with him it was just fantastic! His ability to manage everything professionally makes the whole environment better for everyone involved in it! I just hope we can build something together again in the future.'
  }
];
