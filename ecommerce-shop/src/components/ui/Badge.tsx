import { cn } from '../../lib/utils';

interface BadgeProps {
  count: number;
  className?: string;
}

export function Badge({ count, className }: BadgeProps) {
  if (count === 0) return null;

  return (
    <span
      className={cn(
        'bg-red-600 text-white text-xs font-bold rounded-full',
        'w-5 h-5 flex items-center justify-center',
        className
      )}
    >
      {count > 99 ? '99+' : count}
    </span>
  );
}
