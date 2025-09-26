'use client';

import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { CalculatorDisplay } from '@/components/calculator-display';
import { CalculatorKeypad } from '@/components/calculator-keypad';
import { getAIErrorMessage } from '@/lib/actions';

export function Calculator() {
  const [displayValue, setDisplayValue] = useState('0');
  const [history, setHistory] = useState('');
  const [isResult, setIsResult] = useState(false);

  const processExpressionForEvaluation = (expr: string): string => {
    return expr
      .replace(/×/g, '*')
      .replace(/÷/g, '/')
      .replace(/√/g, 'Math.sqrt')
      .replace(/log/g, 'Math.log10')
      .replace(/sin/g, 'Math.sin(Math.PI/180 *')
      .replace(/cos/g, 'Math.cos(Math.PI/180 *')
      .replace(/tan/g, 'Math.tan(Math.PI/180 *')
      .replace(/xʸ/g, '**');
  };

  const handleButtonClick = async (key: string) => {
    if (key === 'C') {
      setDisplayValue('0');
      setHistory('');
      setIsResult(false);
    } else if (key === 'DEL') {
      if (isResult) return;
      setDisplayValue((prev) => (prev.length > 1 ? prev.slice(0, -1) : '0'));
    } else if (key === '=') {
      if (isResult) return;
      try {
        const expressionToEvaluate = processExpressionForEvaluation(displayValue);
        // eslint-disable-next-line no-new-func
        const result = new Function('return ' + expressionToEvaluate)();

        if (!isFinite(result)) {
            throw new Error('Division by zero');
        }

        setHistory(displayValue + ' =');
        setDisplayValue(String(result));
        setIsResult(true);
      } catch (error) {
        const errorMessage = (error as Error).message;
        let errorType = 'Invalid Expression';
        if (errorMessage.toLowerCase().includes('division by zero')) {
          errorType = 'Division by zero';
        } else if (errorMessage.toLowerCase().includes('unexpected token')) {
            errorType = 'Syntax Error';
        }
        
        const aiMessage = await getAIErrorMessage({ expression: displayValue, errorType });
        setHistory(displayValue + ' =');
        setDisplayValue(aiMessage);
        setIsResult(true);
      }
    } else {
      if (isResult) {
        setHistory('');
        // If the new key is an operator, use the previous result. Otherwise, start fresh.
        if (['+', '-', '×', '÷', 'xʸ'].includes(key)) {
            setDisplayValue(displayValue + key);
        } else {
            setDisplayValue(key);
        }
        setIsResult(false);
      } else {
        setDisplayValue((prev) => (prev === '0' && !'()'.includes(key) ? key : prev + key));
      }
    }
  };

  return (
    <Card className="w-full max-w-sm mx-auto shadow-2xl rounded-2xl overflow-hidden border-4">
      <CardContent className="p-4 space-y-4">
        <CalculatorDisplay displayValue={displayValue} history={history} />
        <CalculatorKeypad onButtonClick={handleButtonClick} />
      </CardContent>
    </Card>
  );
}
