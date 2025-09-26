import type { FC } from 'react';

interface CalculatorDisplayProps {
  displayValue: string;
  history: string;
}

export const CalculatorDisplay: FC<CalculatorDisplayProps> = ({ displayValue, history }) => {
  const isErrorMessage = displayValue.toLowerCase().includes('error') || displayValue.toLowerCase().includes('invalid');
  const displaySize = displayValue.length > 15 ? 'text-2xl' : displayValue.length > 10 ? 'text-4xl' : 'text-5xl';
  
  return (
    <div className="bg-muted/50 rounded-lg p-4 text-right overflow-hidden space-y-2 h-32 flex flex-col justify-end border-b-4 border-border">
      <div className="h-6 text-muted-foreground font-mono text-lg truncate" title={history}>
        {history}
      </div>
      <div 
        className={`font-mono text-foreground font-bold break-all ${isErrorMessage ? 'text-destructive text-lg' : displaySize}`}
        title={displayValue}
      >
        {displayValue}
      </div>
    </div>
  );
};
