import { CalculationResult, Mode } from '@/types';
import { formatINR } from '@/lib/format';

interface ResultsBannerProps {
  result: CalculationResult;
  mode: Mode;
}

export default function ResultsBanner({ result, mode }: ResultsBannerProps) {
  const { profitTarget, bankroll, rows, worstCase, buffer, maxBet } = result;

  return (
    <div className="fade-in">
      <div className="border border-bs-off-white rounded-lg p-6 mb-8 flex items-start gap-6 flex-wrap">
        <div>
          <div className="text-[10px] font-semibold tracking-[2px] uppercase text-bs-muted mb-2">
            {mode === 'bankroll' ? 'Recommended first bet' : 'First bet'}
          </div>
          <div className="font-mono text-[44px] font-medium text-bs-pure leading-none tracking-tight">
            ₹{formatINR(rows[0].bet)}
          </div>
        </div>
        <div className="text-xs text-bs-subtle leading-[1.8]">
          <strong className="text-bs-light font-medium">
            Profit per win: ₹{formatINR(profitTarget)}
          </strong>
          <br />
          Every win — at any match — returns exactly{' '}
          <strong className="text-bs-light font-medium">₹{formatINR(profitTarget)}</strong> net.
          <br />
          {mode === 'bankroll' ? (
            <>
              Your ₹{formatINR(bankroll)} bankroll is fully used safely &nbsp;·&nbsp; buffer:{' '}
              <strong className="text-bs-light font-medium">₹{formatINR(buffer)}</strong>
            </>
          ) : (
            <>
              Required bankroll:{' '}
              <strong className="text-bs-light font-medium">₹{formatINR(worstCase)}</strong> to
              cover all {rows.length} matches
            </>
          )}
        </div>
      </div>

      {maxBet > 50000 && (
        <div className="border border-bs-mid rounded-md px-4 py-3 font-mono text-[11px] text-bs-subtle leading-[1.7] mb-8">
          ⚠ Match {rows.length} requires a bet of{' '}
          <span className="text-bs-light">₹{formatINR(maxBet)}</span>. Confirm your bookmaker
          allows bets this size.
        </div>
      )}
    </div>
  );
}
