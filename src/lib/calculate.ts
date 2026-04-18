import { ScheduleRow } from '@/types';

/**
 * Build the Martingale bet schedule.
 *
 * Each bet is sized so that winning it returns exactly:
 *   (all cumulative losses so far) + profitTarget
 *
 * Formula: bet = ceil((cumLoss + profitTarget) / (odds - 1))
 *
 * This guarantees profitTarget rupees net profit on every win,
 * regardless of where in the sequence it happens.
 */
export function buildSchedule(
  profitTarget: number,
  oddsArr: number[]
): ScheduleRow[] {
  const rows: ScheduleRow[] = [];
  let cumLoss = 0;

  for (let i = 0; i < oddsArr.length; i++) {
    const odds = oddsArr[i];
    const bet = Math.ceil((cumLoss + profitTarget) / (odds - 1));
    const winRet = Math.round(bet * odds);
    const profit = winRet - cumLoss - bet;
    rows.push({ i, bet, odds, winRet, profit, cumLoss });
    cumLoss += bet;
  }

  return rows;
}

/**
 * Given a bankroll, find the highest profitTarget that fits
 * using binary search.
 */
export function maxProfitForBankroll(
  bankroll: number,
  oddsArr: number[]
): number {
  let lo = 1;
  let hi = bankroll;
  let best = 1;

  for (let iter = 0; iter < 64; iter++) {
    const mid = Math.floor((lo + hi) / 2);
    const rows = buildSchedule(mid, oddsArr);
    const total = rows.reduce((s, r) => s + r.bet, 0);

    if (total <= bankroll) {
      best = mid;
      lo = mid + 1;
    } else {
      hi = mid - 1;
    }
  }

  return best;
}
