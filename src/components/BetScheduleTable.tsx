import { CalculationResult, MatchData, PickSide, Mode } from '@/types';
import { formatINR } from '@/lib/format';

interface BetScheduleTableProps {
  result: CalculationResult;
  matches: MatchData[];
  picks: PickSide[];
  mode: Mode;
  getTeam: (i: number) => string;
}

export default function BetScheduleTable({
  result,
  matches,
  mode,
  getTeam,
}: BetScheduleTableProps) {
  const { rows, worstCase, bankroll } = result;
  const pct = Math.min(100, (worstCase / bankroll) * 100);

  return (
    <div className="mb-10 fade-in">
      <div className="text-[10px] font-semibold tracking-[2.5px] uppercase text-bs-muted mb-4">
        Bet schedule
      </div>
      <div className="border border-bs-line rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse min-w-[600px]">
            <thead className="bg-bs-near-black">
              <tr>
                {['#', 'Match', 'Pick', 'Odds', 'Bet', 'Win returns', 'Net profit', 'If lose'].map(
                  (h) => (
                    <th
                      key={h}
                      className="px-3.5 py-2.5 text-left text-[10px] font-medium tracking-[1.5px] uppercase text-bs-muted border-b border-bs-line whitespace-nowrap"
                    >
                      {h}
                    </th>
                  )
                )}
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr
                  key={r.i}
                  className="hover:bg-bs-dark [&:last-child>td]:border-b-0"
                >
                  <td className="px-3.5 py-[11px] border-b border-bs-line font-mono text-xs text-bs-muted whitespace-nowrap">
                    {r.i + 1}
                  </td>
                  <td className="px-3.5 py-[11px] border-b border-bs-line font-mono text-xs text-bs-pure font-medium whitespace-nowrap">
                    {matches[r.i].name || `Match ${r.i + 1}`}
                  </td>
                  <td className="px-3.5 py-[11px] border-b border-bs-line font-mono text-xs text-bs-light whitespace-nowrap">
                    {getTeam(r.i)}
                  </td>
                  <td className="px-3.5 py-[11px] border-b border-bs-line font-mono text-xs text-bs-light whitespace-nowrap">
                    {r.odds.toFixed(2)}×
                  </td>
                  <td className="px-3.5 py-[11px] border-b border-bs-line font-mono text-xs text-bs-pure font-medium whitespace-nowrap">
                    ₹{formatINR(r.bet)}
                  </td>
                  <td className="px-3.5 py-[11px] border-b border-bs-line font-mono text-xs text-bs-light whitespace-nowrap">
                    ₹{formatINR(r.winRet)}
                  </td>
                  <td className="px-3.5 py-[11px] border-b border-bs-line font-mono text-xs text-bs-pure whitespace-nowrap">
                    +₹{formatINR(r.profit)}
                  </td>
                  <td className="px-3.5 py-[11px] border-b border-bs-line font-mono text-xs text-bs-subtle whitespace-nowrap">
                    −₹{formatINR(r.bet)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Progress bar */}
      <div className="mt-4">
        <div className="flex justify-between text-[10px] text-bs-muted mb-1.5 font-mono">
          <span>
            {mode === 'bankroll' ? 'Bankroll usage' : 'Required bankroll'} — worst case
          </span>
          <span>
            ₹{formatINR(worstCase)}
            {mode === 'bankroll' && ` / ₹${formatINR(bankroll)} (${pct.toFixed(0)}%)`}
          </span>
        </div>
        <div className="h-[3px] bg-bs-dark rounded-sm overflow-hidden">
          <div
            className={`h-full rounded-sm transition-[width] duration-600 ease-in-out ${
              pct >= 100 ? 'bg-bs-subtle' : 'bg-bs-pure'
            }`}
            style={{ width: `${pct.toFixed(1)}%` }}
          />
        </div>
      </div>
    </div>
  );
}
