import { CalculationResult } from '@/types';
import { formatINR } from '@/lib/format';

interface MetricsGridProps {
  result: CalculationResult;
}

export default function MetricsGrid({ result }: MetricsGridProps) {
  const { rows, profitTarget, maxBet, worstCase, allWinProfit } = result;

  const metrics = [
    { label: 'First bet', value: `₹${formatINR(rows[0].bet)}`, className: 'text-bs-pure' },
    { label: 'Profit per win', value: `+₹${formatINR(profitTarget)}`, className: 'text-bs-pure' },
    { label: 'Matches', value: `${rows.length}`, className: 'text-bs-white' },
    { label: 'Max single bet', value: `₹${formatINR(maxBet)}`, className: 'text-bs-white' },
    { label: 'Worst-case spend', value: `−₹${formatINR(worstCase)}`, className: 'text-bs-subtle' },
    { label: 'All-win profit', value: `+₹${formatINR(allWinProfit)}`, className: 'text-bs-pure' },
  ];

  return (
    <div className="mb-10 fade-in">
      <div className="text-[10px] font-semibold tracking-[2.5px] uppercase text-bs-muted mb-4">
        Summary
      </div>
      <div className="grid grid-cols-3 gap-px bg-bs-line border border-bs-line rounded-lg overflow-hidden">
        {metrics.map((m, i) => (
          <div key={i} className="bg-bs-near-black p-4">
            <div className="text-[10px] font-medium tracking-[1.5px] uppercase text-bs-muted mb-2">
              {m.label}
            </div>
            <div className={`font-mono text-lg font-medium ${m.className}`}>
              {m.value}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
