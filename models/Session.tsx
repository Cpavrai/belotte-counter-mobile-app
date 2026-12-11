import type { TeamType } from "./Team";

export interface SessionType {
  teams: TeamType[];
  scoreMax: number;
  setSession: Function;
};

export default SessionType;
