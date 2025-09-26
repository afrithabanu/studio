import type { FC } from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Delete } from 'lucide-react';

interface CalculatorKeypadProps {
  onButtonClick: (key: string) => void;
}

const keys = [
  ['C', '(', ')', 'DEL'],
  ['sin', 'cos', 'tan', 'log'],
  ['7', '8', '9', '÷'],
  ['4', '5', '6', '×'],
  ['1', '2', '3', '-'],
  ['0', '.', '√', '+'],
  ['xʸ', '='],
];

export const CalculatorKeypad: FC<CalculatorKeypadProps> = ({ onButtonClick }) => {
  const getButtonVariant = (key: string) => {
    if (['=', 'C', 'DEL'].includes(key)) return 'bg-accent text-accent-foreground hover:bg-accent/90';
    if (['+', '-', '×', '÷'].includes(key)) return 'bg-primary text-primary-foreground hover:bg-primary/90';
    if (['0','1','2','3','4','5','6','7','8','9','.'].includes(key)) return 'bg-secondary text-secondary-foreground hover:bg-secondary/80';
    return 'bg-muted text-muted-foreground hover:bg-muted/80';
  };

  return (
    <div className="grid grid-cols-4 gap-2">
      {keys.flat().map((key) => {
        let span = 'col-span-1';
        if (key === '=') span = 'col-span-3';
        if (key === 'xʸ') span = 'col-span-1';

        // Adjust for the last row layout
        if (keys[keys.length - 1].includes(key)) {
            if (key === 'xʸ') span = 'col-span-1';
            if (key === '=') span = 'col-span-3';
        } else {
            span = 'col-span-1';
        }

        return (
          <Button
            key={key}
            onClick={() => onButtonClick(key)}
            className={cn(
              'h-16 text-xl md:text-2xl font-bold rounded-xl shadow-md transition-transform duration-100 active:scale-95',
              getButtonVariant(key),
              span,
            )}
            aria-label={key}
          >
            {key === 'DEL' ? <Delete /> : key}
          </Button>
        );
      })}
    </div>
  );
};
