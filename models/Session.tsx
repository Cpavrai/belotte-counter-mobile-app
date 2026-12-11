import type { RoundType } from "./Round";
import type { TeamType } from "./Team";

export interface SessionType {
  teams: TeamType[];
  rounds: RoundType[];
  scoreMax: number;
  setSession: Function;
};

export default SessionType;
