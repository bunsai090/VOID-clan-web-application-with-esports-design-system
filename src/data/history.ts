import type { HistoryEvent } from '../types/clan';

export const sampleHistory: HistoryEvent[] = [
  {
    id: 'h01',
    title: 'The Genesis of VOID Clan',
    description:
      'Forged out of the chaos of Fearless Fiord drops, VOID was founded by veteran survivors with one clear vision: build a disciplined, ruthless competitive unit bound by loyalty and tactical execution.',
    date: '2024-01-01',
    eventType: 'founding',
    imageUrl: '/09fedc39-9c61-40f8-8eb9-57033151eda3.jpg'
  },
  {
    id: 'h02',
    title: 'The First 10 Survivors: Founding Vanguard',
    description:
      'The initial 10-player vanguard was officially established after rigorous tryouts. Rules of communication, callout discipline, and combat roles were set into VOID’s permanent competitive code.',
    date: '2024-01-20',
    eventType: 'founding'
  },
  {
    id: 'h03',
    title: 'Formation of Tactical Squads Alpha & Bravo',
    description:
      'Due to rising scrim schedules, clan leadership split the roster into specialized fireteams: Squad Alpha for frontline assault and Squad Bravo for tactical flank rotations.',
    date: '2024-03-15',
    eventType: 'growth'
  },
  {
    id: 'h04',
    title: 'The Gas Station Defense — 4v16 Scrim Victory',
    description:
      'A legendary final circle showdown. Trapped inside the shrinking radiation zone at Ghas gas station, Squad Alpha held the chokepoint against three converging squads to secure the Chicken Dinner.',
    date: '2024-06-22',
    eventType: 'battle',
    imageUrl: '/57676a97-e508-4b5b-b89a-07c38a9ecf82.jpg'
  },
  {
    id: 'h05',
    title: 'Roster Expansion: 30 Competitive Operators',
    description:
      'Following a surge of enlistment applications across the ROS REBORN V2 community, VOID expanded its active ranks, welcoming top fraggers and disciplined scout players.',
    date: '2024-10-10',
    eventType: 'growth'
  },
  {
    id: 'h06',
    title: 'Champions of the Fearless Fiord Invitational',
    description:
      'VOID secured its first major community tournament championship with back-to-back first-place finishes in rounds 4 and 5, setting the tournament record with 34 collective eliminations.',
    date: '2025-02-18',
    eventType: 'battle',
    imageUrl: '/627e8020-f4ca-4a0b-8d59-adfb915e8df7.jpg'
  },
  {
    id: 'h07',
    title: 'Official Esports Command Platform Launch',
    description:
      'Transitioned into a recognized gaming organization with an official digital headquarters, real-time player directory, and centralized Supabase cloud management console.',
    date: '2025-06-05',
    eventType: 'milestone'
  }
];
