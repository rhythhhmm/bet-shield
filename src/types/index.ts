export interface MatchData {
  name: string;
  t1: string;
  o1: number;
  t2: string;
  o2: number;
}

export type PickSide = 1 | 2;

export interface ScheduleRow {
  i: number;
  bet: number;
  odds: number;
  winRet: number;
  profit: number;
  cumLoss: number;
}

export interface ScenarioRow {
  matchName: string;
  teamName: string;
  lossCount: number;
  invested: number;
  winReturns: number;
  netProfit: number;
  roi: number;
}

export interface CalculationResult {
  profitTarget: number;
  bankroll: number;
  rows: ScheduleRow[];
  worstCase: number;
  maxBet: number;
  allWinProfit: number;
  buffer: number;
  scenarios: ScenarioRow[];
}

export type Mode = 'bankroll' | 'profit';

export interface LiveHint {
  line1: string;
  line2: string;
}

export const DEFAULT_MATCHES: MatchData[] = [
  { name: 'RCB vs LSG', t1: 'RCB', o1: 1.50, t2: 'LSG', o2: 2.55 },
  { name: 'MI vs PBKS', t1: 'MI', o1: 1.70, t2: 'PBKS', o2: 2.15 },
  { name: 'GT vs KKR', t1: 'GT', o1: 1.50, t2: 'KKR', o2: 2.55 },
  { name: 'SRH vs CSK', t1: 'SRH', o1: 1.65, t2: 'CSK', o2: 2.20 },
];
