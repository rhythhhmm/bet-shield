import { CalculationResult } from '@/types';
import { formatINR } from '@/lib/format';

interface ScenariosTableProps {
  result: CalculationResult;
}

export default function ScenariosTable({ result }: ScenariosTableProps) {
  const { scenarios, allWinProfit, worstCase } = result;

  return (
    <div className="mb-10 fade-in">
      <div className="text-[10px] font-semibold tracking-[2.5px] uppercase text-bs-muted mb-4">
        Scenarios
      </div>
      <div className="border border-bs-line rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse min-w-[600px]">
            <thead className="bg-bs-near-black">
              <tr>
                {['First win', 'Losses before', 'Total invested', 'Win returns', 'Net profit', 'ROI'].map(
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
              {scenarios.map((s, i) => (
                <tr
                  key={i}
                  className="hover:bg-bs-dark [&:last-child>td]:border-b-0"
                >
                  <td className="px-3.5 py-[11px] border-b border-bs-line font-mono text-xs text-bs-pure font-medium whitespace-nowrap">
                    {s.matchName}{' '}
                    <span className="text-bs-muted text-[10px]">({s.teamName})</span>
                  </td>
                  <td className="px-3.5 py-[11px] border-b border-bs-line font-mono text-xs text-bs-muted whitespace-nowrap">
                    {i === 0 ? '—' : `${i} loss${i > 1 ? 'es' : ''}`}
                  </td>
                  <td className="px-3.5 py-[11px] border-b border-bs-line font-mono text-xs text-bs-muted whitespace-nowrap">
                    ₹{formatINR(s.invested)}
                  </td>
                  <td className="px-3.5 py-[11px] border-b border-bs-line font-mono text-xs text-bs-light whitespace-nowrap">
                    ₹{formatINR(s.winReturns)}
                  </td>
                  <td className="px-3.5 py-[11px] border-b border-bs-line font-mono text-xs text-bs-pure whitespace-nowrap">
                    +₹{formatINR(s.netProfit)}
                  </td>
                  <td className="px-3.5 py-[11px] border-b border-bs-line font-mono text-xs text-bs-pure whitespace-nowrap">
                    +{s.roi.toFixed(1)}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Extremes */}
      <div className="grid grid-cols-2 gap-px bg-bs-line border border-bs-line rounded-lg overflow-hidden mt-4">
        <div className="bg-bs-near-black p-4">
          <div className="text-[10px] text-bs-muted mb-1.5 tracking-[1px] uppercase">
            Win every match
          </div>
          <div className="font-mono text-base font-medium text-bs-pure">
            +₹{formatINR(allWinProfit)}
          </div>
        </div>
        <div className="bg-bs-near-black p-4">
          <div className="text-[10px] text-bs-muted mb-1.5 tracking-[1px] uppercase">
            Lose every match
          </div>
          <div className="font-mono text-base font-medium text-bs-subtle">
            −₹{formatINR(worstCase)}
          </div>
        </div>
      </div>
    </div>
  );
}
