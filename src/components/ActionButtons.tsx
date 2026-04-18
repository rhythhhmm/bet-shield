interface ActionButtonsProps {
  onCalculate: () => void;
  onReset: () => void;
}

export default function ActionButtons({ onCalculate, onReset }: ActionButtonsProps) {
  return (
    <div className="mt-8">
      <button
        id="calculateBtn"
        onClick={onCalculate}
        className="w-full py-3.5 bg-bs-pure text-bs-black border-none rounded-md font-sans text-[13px] font-semibold tracking-[1px] uppercase cursor-pointer transition-opacity duration-150 hover:opacity-[0.88]"
      >
        Calculate
      </button>
      <button
        id="resetBtn"
        onClick={onReset}
        className="w-full py-[11px] bg-transparent border border-bs-line rounded-md text-bs-muted font-sans text-xs font-medium cursor-pointer transition-colors duration-150 mt-2 hover:border-bs-mid hover:text-bs-light"
      >
        Reset
      </button>
    </div>
  );
}
