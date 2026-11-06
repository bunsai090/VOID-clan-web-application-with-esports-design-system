import type { Application } from '../types/clan';

// SAMPLE DATA — placeholder applications for testing the review flow.
export const sampleApplications: Application[] = [
{ id: 'ap01', ign: 'Applicant_01', age: 19, previousClan: 'Sample Clan', experience: 'Sample: 2 years of ranked squad play.', reason: 'Sample: Looking for an organized, active clan.', contact: 'Discord: applicant_01', status: 'pending', submittedAt: '2025-06-20T10:30:00.000Z' },
{ id: 'ap02', ign: 'Applicant_02', age: null, previousClan: '', experience: 'Sample: Casual player, mostly duo.', reason: 'Sample: Want to improve and play in tournaments.', contact: 'Facebook: applicant.02', status: 'reviewing', submittedAt: '2025-06-18T15:05:00.000Z' },
{ id: 'ap03', ign: 'Applicant_03', age: 22, previousClan: '', experience: 'Sample: Former squad leader.', reason: 'Sample: Friends are already in VOID.', contact: 'Discord: applicant_03', status: 'rejected', submittedAt: '2025-06-10T08:45:00.000Z' }];