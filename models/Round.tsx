import type { AnnounceType } from "./Announce";

/** One value entered during a round, for one team. */
export interface ScoreEntryType {
  team: number;
  points: number;
}

export interface RoundType {
  entries: ScoreEntryType[];
  announces: AnnounceType[];
}

export const createRound = (): RoundType => ({ entries: [], announces: [] });

/** Points scored by each team in one round. */
export const getRoundTotals = (round: RoundType, teamCount: number): number[] => {
  const totals: number[] = new Array(teamCount).fill(0);
  round.entries.forEach(({ team, points }) => {
    totals[team] += points;
  });
  return totals;
};

/** Points scored by each team over all rounds. */
export const getTeamScores = (rounds: RoundType[], teamCount: number): number[] =>
  rounds.reduce((scores, round) => {
    const totals = getRoundTotals(round, teamCount);
    return scores.map((score, team) => score + totals[team]);
  }, new Array(teamCount).fill(0) as number[]);

export default RoundType;
