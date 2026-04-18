import { Mode } from '@/types';

interface ModeToggleProps {
  mode: Mode;
  onModeChange: (mode: Mode) => void;
}

export default function ModeToggle({ mode, onModeChange }: ModeToggleProps) {
  return (
    <div className="mb-8">
      <div className="text-[10px] font-semibold tracking-[2.5px] uppercase text-bs-muted mb-4">
        Mode
      </div>
      <div className="flex gap-0.5 bg-bs-near-black border border-bs-line rounded-lg p-[3px]">
        <button
          id="btnBankroll"
          onClick={() => onModeChange('bankroll')}
          className={`flex-1 py-[9px] px-3 rounded-md cursor-pointer font-sans text-xs font-medium tracking-[0.3px] transition-all duration-150 ${
            mode === 'bankroll'
              ? 'bg-bs-dark text-bs-pure border border-bs-line'
              : 'bg-transparent text-bs-muted border border-transparent'
          }`}
        >
          I have a bankroll — recommend my profit target
        </button>
        <button
          id="btnProfit"
          onClick={() => onModeChange('profit')}
          className={`flex-1 py-[9px] px-3 rounded-md cursor-pointer font-sans text-xs font-medium tracking-[0.3px] transition-all duration-150 ${
            mode === 'profit'
              ? 'bg-bs-dark text-bs-pure border border-bs-line'
              : 'bg-transparent text-bs-muted border border-transparent'
          }`}
        >
          I have a profit target — tell me what I need
        </button>
      </div>
    </div>
  );
}
