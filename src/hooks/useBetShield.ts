'use client';

import { useState, useCallback, useMemo } from 'react';
import {
  MatchData,
  PickSide,
  Mode,
  CalculationResult,
  ScenarioRow,
  LiveHint,
  DEFAULT_MATCHES,
} from '@/types';
import { buildSchedule, maxProfitForBankroll } from '@/lib/calculate';
import { formatINR } from '@/lib/format';

export function useBetShield() {
  const [matches, setMatches] = useState<MatchData[]>(
    () => DEFAULT_MATCHES.map((d) => ({ ...d }))
  );
  const [picks, setPicks] = useState<PickSide[]>(
    () => DEFAULT_MATCHES.map(() => 1 as PickSide)
  );
  const [mode, setMode] = useState<Mode>('bankroll');
  const [bankrollValue, setBankrollValue] = useState(5000);
  const [profitValue, setProfitValue] = useState(500);
  const [results, setResults] = useState<CalculationResult | null>(null);

  // Derived: odds array based on current picks
  const oddsArr = useMemo(
    () => matches.map((m, i) => (picks[i] === 1 ? m.o1 : m.o2)),
    [matches, picks]
  );

  // Derived: live hint
  const liveHint: LiveHint = useMemo(() => {
    if (mode === 'bankroll') {
      const target = maxProfitForBankroll(bankrollValue, oddsArr);
      const rows = buildSchedule(target, oddsArr);
      const used = rows.reduce((s, r) => s + r.bet, 0);
      return {
        line1: `Recommended profit target: ₹${formatINR(target)} per win`,
        line2: `Worst-case spend: ₹${formatINR(used)}  ·  Buffer: ₹${formatINR(bankrollValue - used)}`,
      };
    } else {
      const rows = buildSchedule(profitValue, oddsArr);
      const needed = rows.reduce((s, r) => s + r.bet, 0);
      const maxBet = rows[rows.length - 1].bet;
      return {
        line1: `Required bankroll: ₹${formatINR(needed)}`,
        line2: `Max single bet (match ${rows.length}): ₹${formatINR(maxBet)}`,
      };
    }
  }, [mode, bankrollValue, profitValue, oddsArr]);

  const getTeam = useCallback(
    (i: number) => (picks[i] === 1 ? matches[i].t1 || 'Team A' : matches[i].t2 || 'Team B'),
    [matches, picks]
  );

  const addMatch = useCallback(() => {
    setMatches((prev) => [...prev, { name: '', t1: 'Team A', o1: 2.0, t2: 'Team B', o2: 2.0 }]);
    setPicks((prev) => [...prev, 1]);
  }, []);

  const removeMatch = useCallback(
    (index: number) => {
      if (matches.length <= 1) return;
      setMatches((prev) => prev.filter((_, i) => i !== index));
      setPicks((prev) => prev.filter((_, i) => i !== index));
    },
    [matches.length]
  );

  const updateMatch = useCallback(
    (index: number, field: keyof MatchData, value: string | number) => {
      setMatches((prev) =>
        prev.map((m, i) => (i === index ? { ...m, [field]: value } : m))
      );
    },
    []
  );

  const setPick = useCallback((index: number, side: PickSide) => {
    setPicks((prev) => prev.map((p, i) => (i === index ? side : p)));
  }, []);

  const calculate = useCallback(() => {
    let profitTarget: number;
    let bankroll: number;

    if (mode === 'bankroll') {
      bankroll = bankrollValue;
      profitTarget = maxProfitForBankroll(bankroll, oddsArr);
    } else {
      profitTarget = profitValue;
      const tempRows = buildSchedule(profitTarget, oddsArr);
      bankroll = tempRows.reduce((s, r) => s + r.bet, 0);
    }

    const rows = buildSchedule(profitTarget, oddsArr);
    const worstCase = rows.reduce((s, r) => s + r.bet, 0);
    const maxBet = rows[rows.length - 1].bet;
    const allWinProfit = rows.reduce((s, r) => s + r.profit, 0);
    const buffer = bankroll - worstCase;

    const scenarios: ScenarioRow[] = rows.map((r, i) => {
      const invested = rows.slice(0, i + 1).reduce((s, x) => s + x.bet, 0);
      const net = r.winRet - invested;
      const roi = (net / invested) * 100;
      return {
        matchName: matches[r.i].name || `Match ${r.i + 1}`,
        teamName: getTeam(r.i),
        lossCount: i,
        invested,
        winReturns: r.winRet,
        netProfit: net,
        roi,
      };
    });

    setResults({
      profitTarget,
      bankroll,
      rows,
      worstCase,
      maxBet,
      allWinProfit,
      buffer,
      scenarios,
    });
  }, [mode, bankrollValue, profitValue, oddsArr, matches, getTeam]);

  const reset = useCallback(() => {
    setResults(null);
    setBankrollValue(5000);
    setProfitValue(500);
    setMatches(DEFAULT_MATCHES.map((d) => ({ ...d })));
    setPicks(DEFAULT_MATCHES.map(() => 1 as PickSide));
  }, []);

  return {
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
  };
}
