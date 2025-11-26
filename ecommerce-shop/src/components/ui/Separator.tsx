import { type HTMLAttributes } from 'react';
import { cn } from '../../lib/utils';

interface SeparatorProps extends HTMLAttributes<HTMLDivElement> {}

export function Separator({ className, ...props }: SeparatorProps) {
  return (
    <div
      className={cn('border-t border-gray-200', className)}
      {...props}
    />
  );
}
