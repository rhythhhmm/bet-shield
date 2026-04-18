'use client';

import { useRef } from 'react';
import { useBetShield } from '@/hooks/useBetShield';
import Header from '@/components/Header';
import ModeToggle from '@/components/ModeToggle';
import BankrollPanel from '@/components/BankrollPanel';
import ProfitPanel from '@/components/ProfitPanel';
import MatchList from '@/components/MatchList';
import ActionButtons from '@/components/ActionButtons';
import ResultsBanner from '@/components/ResultsBanner';
import MetricsGrid from '@/components/MetricsGrid';
import BetScheduleTable from '@/components/BetScheduleTable';
import ScenariosTable from '@/components/ScenariosTable';
import Footer from '@/components/Footer';

export default function Home() {
  const {
    matches,
    picks,
    mode,
    setMode,
    bankrollValue,
    setBankrollValue,
    profitValue,
    setProfitValue,
    results,
    liveHint,
    addMatch,
    removeMatch,
    updateMatch,
    setPick,
    calculate,
    reset,
    getTeam,
  } = useBetShield();

  const resultsRef = useRef<HTMLDivElement>(null);

  const handleCalculate = () => {
    calculate();
    setTimeout(() => {
      resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 50);
  };

  const handleReset = () => {
    reset();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <main
      style={{ maxWidth: '680px', margin: '0 auto', padding: '64px 24px 120px' }}
    >
      <Header />

      <ModeToggle mode={mode} onModeChange={setMode} />

      {mode === 'bankroll' ? (
        <BankrollPanel
          value={bankrollValue}
          onChange={setBankrollValue}
          hint={liveHint}
        />
      ) : (
        <ProfitPanel
          value={profitValue}
          onChange={setProfitValue}
          hint={liveHint}
        />
      )}

      {/* Divider */}
      <hr
        style={{ border: 'none', borderTop: '1px solid #282828', margin: '32px 0' }}
      />

      <MatchList
        matches={matches}
        picks={picks}
        onUpdateMatch={updateMatch}
        onSetPick={setPick}
        onRemove={removeMatch}
        onAdd={addMatch}
      />

      <ActionButtons onCalculate={handleCalculate} onReset={handleReset} />

      {/* Results */}
      {results && (
        <div ref={resultsRef} style={{ marginTop: '56px' }}>
          <ResultsBanner result={results} mode={mode} />
          <MetricsGrid result={results} />
          <BetScheduleTable
            result={results}
            matches={matches}
            picks={picks}
            mode={mode}
            getTeam={getTeam}
          />
          <ScenariosTable result={results} />
        </div>
      )}

      <Footer />
    </main>
  );
}
