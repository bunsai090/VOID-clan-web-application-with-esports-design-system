import React from 'react';
import { useClanData } from '../contexts/ClanDataContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { ErrorState } from '../components/common/ErrorState';
import { CoreValuesSection } from '../components/home/CoreValuesSection';
import { FeaturedLeadership } from '../components/home/FeaturedLeadership';
import { FeaturedMembers } from '../components/home/FeaturedMembers';
import { GalleryPreview } from '../components/home/GalleryPreview';
import { HeroSection } from '../components/home/HeroSection';
import { OverviewStats } from '../components/home/OverviewStats';
import { RecentAchievements } from '../components/home/RecentAchievements';
import { RecruitBanner } from '../components/home/RecruitBanner';

export function Home() {
  useDocumentTitle('');
  const { data, loading, error, reload } = useClanData();
  const { settings, members, squads, achievements, gallery } = data;

  const stats = [
    {
      label: 'Members',
      value: members.length > 0 ? String(members.length).padStart(2, '0') : '20–50',
      sublabel: 'Competitive Roster'
    },
    {
      label: 'Squads',
      value: String(squads.length || 1).padStart(2, '0'),
      sublabel: 'Tactical Formations'
    },
    {
      label: 'Community',
      value: '01',
      sublabel: 'One Identity'
    },
    {
      label: 'Memories',
      value: '∞',
      sublabel: `${achievements.length} Victories & Battles`
    }
  ];


  return (
    <>
      <HeroSection settings={settings} />
      <OverviewStats loading={loading} stats={stats} />
      <CoreValuesSection settings={settings} />
      {error &&
      <div className="container pt-12">
          <ErrorState message={error} onRetry={reload} />
        </div>
      }
      <FeaturedLeadership members={members} loading={loading} />
      <FeaturedMembers members={members} squads={squads} clanTag={settings.clanTag} loading={loading} />
      <RecentAchievements achievements={achievements} members={members} loading={loading} />
      <GalleryPreview images={gallery} loading={loading} />
      <RecruitBanner settings={settings} />
    </>);

}