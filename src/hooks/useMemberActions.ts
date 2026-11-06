import { useClanData } from '../contexts/ClanDataContext';
import type { ClanPosition, Member, Squad } from '../types/clan';

/** Member/squad writes that must keep related records consistent. */
export function useMemberActions() {
  const { data, save } = useClanData();

  /** Saves a member. Only one Clan Leader is allowed — a previous leader becomes Co-Leader. */
  const saveMember = async (member: Member) => {
    if (member.clanPosition === 'leader') {
      const previous = data.members.filter((m) => m.clanPosition === 'leader' && m.id !== member.id);
      for (const p of previous) await save('members', { ...p, clanPosition: 'co_leader' });
    }
    await save('members', member);
  };

  const setPosition = async (member: Member, position: ClanPosition) => saveMember({ ...member, clanPosition: position });

  const assignSquad = async (member: Member, squadId: string | null) => {
    await save('members', { ...member, squadId });
    // A leader who leaves their squad stops leading it.
    const led = data.squads.find((s) => s.leaderId === member.id && s.id !== squadId);
    if (led) await save('squads', { ...led, leaderId: null });
  };

  /** Saves a squad and moves its leader into it. */
  const saveSquad = async (squad: Squad) => {
    await save('squads', squad);
    const leader = data.members.find((m) => m.id === squad.leaderId);
    if (leader && leader.squadId !== squad.id) {
      await save('members', { ...leader, squadId: squad.id });
      const old = data.squads.find((s) => s.leaderId === leader.id && s.id !== squad.id);
      if (old) await save('squads', { ...old, leaderId: null });
    }
  };

  return { saveMember, setPosition, assignSquad, saveSquad };
}