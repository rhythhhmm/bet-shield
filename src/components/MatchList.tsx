import { MatchData, PickSide } from '@/types';
import MatchCard from './MatchCard';

interface MatchListProps {
  matches: MatchData[];
  picks: PickSide[];
  onUpdateMatch: (index: number, field: keyof MatchData, value: string | number) => void;
  onSetPick: (index: number, side: PickSide) => void;
  onRemove: (index: number) => void;
  onAdd: () => void;
}

export default function MatchList({
  matches,
  picks,
  onUpdateMatch,
  onSetPick,
  onRemove,
  onAdd,
}: MatchListProps) {
  return (
    <div>
      <div className="text-[10px] font-semibold tracking-[2.5px] uppercase text-bs-muted mb-4">
        Matches
      </div>
      <div className="flex flex-col gap-2 mb-4">
        {matches.map((match, i) => (
          <MatchCard
            key={i}
            match={match}
            index={i}
            pick={picks[i]}
            canRemove={matches.length > 1}
            onUpdateMatch={onUpdateMatch}
            onSetPick={onSetPick}
            onRemove={onRemove}
          />
        ))}
      </div>
      <button
        onClick={onAdd}
        className="w-full bg-transparent border border-dashed border-bs-line rounded-md py-[11px] text-bs-muted font-sans text-xs font-medium cursor-pointer transition-colors duration-150 hover:border-bs-subtle hover:text-bs-light"
      >
        + add match
      </button>
    </div>
  );
}
