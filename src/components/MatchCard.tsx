import { MatchData, PickSide } from '@/types';

interface MatchCardProps {
  match: MatchData;
  index: number;
  pick: PickSide;
  canRemove: boolean;
  onUpdateMatch: (index: number, field: keyof MatchData, value: string | number) => void;
  onSetPick: (index: number, side: PickSide) => void;
  onRemove: (index: number) => void;
}

export default function MatchCard({
  match,
  index,
  pick,
  canRemove,
  onUpdateMatch,
  onSetPick,
  onRemove,
}: MatchCardProps) {
  return (
    <div
      className={`bg-bs-near-black border rounded-lg overflow-hidden transition-colors duration-150 ${
        pick ? 'border-bs-subtle' : 'border-bs-line'
      }`}
    >
      {/* Header */}
      <div className="flex items-center gap-3 px-3.5 py-3 border-b border-bs-line">
        <span className="font-mono text-[10px] text-bs-muted min-w-[20px]">
          {String(index + 1).padStart(2, '0')}
        </span>
        <input
          type="text"
          placeholder="Match name"
          value={match.name}
          onChange={(e) => onUpdateMatch(index, 'name', e.target.value)}
          className="flex-1 bg-transparent border-none p-0 text-[13px] font-sans text-bs-off-white outline-none placeholder:text-bs-muted"
        />
        {canRemove && (
          <button
            onClick={() => onRemove(index)}
            className="bg-transparent border-none text-bs-muted cursor-pointer text-base leading-none px-1 py-0.5 transition-colors duration-150 hover:text-bs-light font-sans"
          >
            ×
          </button>
        )}
      </div>

      {/* Teams */}
      <div className="grid grid-cols-2">
        {/* Team 1 */}
        <div
          onClick={() => onSetPick(index, 1)}
          className={`px-3.5 py-3 cursor-pointer transition-colors duration-150 relative border-r border-bs-line hover:bg-bs-dark ${
            pick === 1 ? 'bg-bs-dark' : ''
          }`}
        >
          {pick === 1 && (
            <div className="absolute top-0 left-0 right-0 h-0.5 bg-bs-pure" />
          )}
          <input
            type="text"
            placeholder="Team A"
            value={match.t1}
            onClick={(e) => e.stopPropagation()}
            onChange={(e) => onUpdateMatch(index, 't1', e.target.value)}
            className="bg-transparent border-none text-bs-off-white text-[13px] font-medium font-sans w-full p-0 mb-1.5 cursor-text outline-none placeholder:text-bs-muted"
          />
          <div className="flex items-center gap-1.5">
            <span className="font-mono text-[10px] text-bs-muted">@</span>
            <input
              type="number"
              min={1.01}
              step={0.05}
              value={match.o1}
              onClick={(e) => e.stopPropagation()}
              onChange={(e) =>
                onUpdateMatch(index, 'o1', parseFloat(e.target.value) || 1.5)
              }
              className="bg-transparent border-none border-b border-b-bs-line p-0 py-0.5 font-mono text-[13px] text-bs-light w-[60px] transition-colors duration-150 outline-none focus:border-b-bs-subtle"
            />
          </div>
          <div
            className={`text-[10px] font-semibold tracking-[1px] uppercase mt-2 ${
              pick === 1 ? 'text-bs-pure' : 'text-bs-muted'
            }`}
          >
            {pick === 1 ? '✓ selected' : 'pick'}
          </div>
        </div>

        {/* Team 2 */}
        <div
          onClick={() => onSetPick(index, 2)}
          className={`px-3.5 py-3 cursor-pointer transition-colors duration-150 relative hover:bg-bs-dark ${
            pick === 2 ? 'bg-bs-dark' : ''
          }`}
        >
          {pick === 2 && (
            <div className="absolute top-0 left-0 right-0 h-0.5 bg-bs-pure" />
          )}
          <input
            type="text"
            placeholder="Team B"
            value={match.t2}
            onClick={(e) => e.stopPropagation()}
            onChange={(e) => onUpdateMatch(index, 't2', e.target.value)}
            className="bg-transparent border-none text-bs-off-white text-[13px] font-medium font-sans w-full p-0 mb-1.5 cursor-text outline-none placeholder:text-bs-muted"
          />
          <div className="flex items-center gap-1.5">
            <span className="font-mono text-[10px] text-bs-muted">@</span>
            <input
              type="number"
              min={1.01}
              step={0.05}
              value={match.o2}
              onClick={(e) => e.stopPropagation()}
              onChange={(e) =>
                onUpdateMatch(index, 'o2', parseFloat(e.target.value) || 1.5)
              }
              className="bg-transparent border-none border-b border-b-bs-line p-0 py-0.5 font-mono text-[13px] text-bs-light w-[60px] transition-colors duration-150 outline-none focus:border-b-bs-subtle"
            />
          </div>
          <div
            className={`text-[10px] font-semibold tracking-[1px] uppercase mt-2 ${
              pick === 2 ? 'text-bs-pure' : 'text-bs-muted'
            }`}
          >
            {pick === 2 ? '✓ selected' : 'pick'}
          </div>
        </div>
      </div>
    </div>
  );
}
