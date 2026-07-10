import { useCallback, useMemo, useState } from 'react';
import { generateStatement, savingsVsWholesale, savingsVsWholesaleMarkup, savingsVsTrueZero } from '../utils/statements';

export function drillAnswerKey(statement) {
  if (statement.type === 'ixplus') {
    const s = savingsVsWholesaleMarkup(statement);
    return {
      model: 'Interchange-Plus',
      effectiveRate: statement.effectiveRate,
      markupBps: statement.markupBps,
      monthlySavings: s.totalMonthlySavings,
      annualSavings: s.annualSavings,
    };
  }
  if (statement.type === 'flatrate') {
    const s = savingsVsTrueZero(statement);
    return {
      model: 'Flat Rate',
      effectiveRate: statement.effectiveRate,
      monthlySavings: s.monthlySavings,
      annualSavings: s.annualSavings,
    };
  }
  const s = savingsVsWholesale(statement);
  return {
    model: 'Tiered',
    effectiveRate: statement.effectiveRate,
    monthlySavings: s.monthlySavings,
    annualSavings: s.annualSavings,
  };
}

export function withinTolerance(guess, actual, pct = 0.08) {
  const g = parseFloat(String(guess).replace(/[^0-9.-]/g, ''));
  if (Number.isNaN(g)) return false;
  const tolerance = Math.max(Math.abs(actual) * pct, 1);
  return Math.abs(g - actual) <= tolerance;
}

export function useStatementDrill(type, count = 5) {
  const [statements] = useState(() => Array.from({ length: count }, () => generateStatement(type)));
  const [index, setIndex] = useState(0);
  const [results, setResults] = useState([]); // { correctFields, totalFields }
  const [finished, setFinished] = useState(false);

  const current = statements[index];
  const answerKey = useMemo(() => (current ? drillAnswerKey(current) : null), [current]);

  const submitAnswers = useCallback(
    (userAnswers) => {
      if (!answerKey) return null;
      const numericFields = Object.keys(answerKey).filter((k) => k !== 'model');
      const fieldResults = {};
      let correct = 0;
      numericFields.forEach((field) => {
        const ok = withinTolerance(userAnswers[field], answerKey[field]);
        fieldResults[field] = ok;
        if (ok) correct += 1;
      });
      const modelCorrect = userAnswers.model === answerKey.model;
      fieldResults.model = modelCorrect;
      const totalFields = numericFields.length + 1;
      const correctFields = correct + (modelCorrect ? 1 : 0);
      const record = { correctFields, totalFields, accuracy: Math.round((correctFields / totalFields) * 100), fieldResults };
      setResults((prev) => [...prev, record]);
      return record;
    },
    [answerKey]
  );

  const next = useCallback(() => {
    if (index + 1 >= statements.length) {
      setFinished(true);
    } else {
      setIndex((i) => i + 1);
    }
  }, [index, statements.length]);

  const overallAccuracy = useMemo(() => {
    if (results.length === 0) return 0;
    const totalCorrect = results.reduce((s, r) => s + r.correctFields, 0);
    const totalFields = results.reduce((s, r) => s + r.totalFields, 0);
    return Math.round((totalCorrect / totalFields) * 100);
  }, [results]);

  return {
    statements,
    current,
    index,
    answerKey,
    results,
    finished,
    submitAnswers,
    next,
    overallAccuracy,
    total: statements.length,
  };
}
