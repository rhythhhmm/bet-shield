import { LiveHint } from '@/types';

interface ProfitPanelProps {
  value: number;
  onChange: (val: number) => void;
  hint: LiveHint;
}

export default function ProfitPanel({ value, onChange, hint }: ProfitPanelProps) {
  return (
    <div>
      <div className="mb-5">
        <label className="block text-[11px] font-medium tracking-[1px] uppercase text-bs-subtle mb-2">
          Desired profit per win (₹)
        </label>
        <div className="relative">
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 font-mono text-[13px] text-bs-muted pointer-events-none">
            ₹
          </span>
          <input
            type="number"
            id="profitInput"
            value={value}
            min={1}
            onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
            className="w-full bg-bs-near-black border border-bs-line rounded-md py-[11px] pl-[30px] pr-3 font-mono text-sm text-bs-white outline-none transition-colors duration-150 focus:border-bs-subtle placeholder:text-bs-muted"
          />
        </div>
      </div>
      <div className="font-mono text-[11px] text-bs-subtle bg-bs-near-black border border-bs-line rounded-md px-3.5 py-2.5 leading-[1.7]">
        <span className="text-bs-pure font-medium">{hint.line1}</span>
        <br />
        <span className="text-bs-pure font-medium">{hint.line2}</span>
      </div>
    </div>
  );
}
