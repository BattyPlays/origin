import { useState, useEffect } from 'react';
import { differenceInSeconds } from 'date-fns';
import { Clock } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Countdown({ endDate, className }: { endDate: string, className?: string }) {
  const [timeLeft, setTimeLeft] = useState<{
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
    isOver: boolean;
  }>({ days: 0, hours: 0, minutes: 0, seconds: 0, isOver: false });

  useEffect(() => {
    const end = new Date(endDate);

    const calculateTimeLeft = () => {
      const totalSeconds = differenceInSeconds(end, new Date());

      if (totalSeconds <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0, isOver: true });
        return;
      }

      setTimeLeft({
        days: Math.floor(totalSeconds / (3600 * 24)),
        hours: Math.floor((totalSeconds % (3600 * 24)) / 3600),
        minutes: Math.floor((totalSeconds % 3600) / 60),
        seconds: totalSeconds % 60,
        isOver: false
      });
    };

    calculateTimeLeft();
    const interval = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(interval);
  }, [endDate]);

  if (timeLeft.isOver) {
    return (
      <div className={cn("flex items-center gap-1.5 text-sm font-medium text-destructive", className)}>
        <Clock className="w-4 h-4" />
        <span>Ended</span>
      </div>
    );
  }

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <Clock className="w-4 h-4 text-accent" />
      <div className="flex gap-1.5 text-sm font-mono font-medium">
        {timeLeft.days > 0 && (
          <span className="bg-white/10 px-2 py-0.5 rounded-md backdrop-blur-sm border border-white/5">
            {timeLeft.days}d
          </span>
        )}
        <span className="bg-white/10 px-2 py-0.5 rounded-md backdrop-blur-sm border border-white/5">
          {timeLeft.hours.toString().padStart(2, '0')}h
        </span>
        <span className="bg-white/10 px-2 py-0.5 rounded-md backdrop-blur-sm border border-white/5 text-muted-foreground">
          :
        </span>
        <span className="bg-white/10 px-2 py-0.5 rounded-md backdrop-blur-sm border border-white/5">
          {timeLeft.minutes.toString().padStart(2, '0')}m
        </span>
        <span className="bg-white/10 px-2 py-0.5 rounded-md backdrop-blur-sm border border-white/5 text-muted-foreground">
          :
        </span>
        <span className="bg-primary/20 text-primary-foreground px-2 py-0.5 rounded-md backdrop-blur-sm border border-primary/30">
          {timeLeft.seconds.toString().padStart(2, '0')}s
        </span>
      </div>
    </div>
  );
}
