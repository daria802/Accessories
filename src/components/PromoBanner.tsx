import { useEffect, useState } from 'react';

export function PromoBanner() {
  const [timeLeft, setTimeLeft] = useState({
    days: 3,
    hours: 12,
    minutes: 45,
    seconds: 30,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { days, hours, minutes, seconds } = prev;
        
        if (seconds > 0) {
          seconds--;
        } else {
          seconds = 59;
          if (minutes > 0) {
            minutes--;
          } else {
            minutes = 59;
            if (hours > 0) {
              hours--;
            } else {
              hours = 23;
              if (days > 0) {
                days--;
              }
            }
          }
        }
        
        return { days, hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="bg-[#0F0F0F] text-[#F5F5F7] py-16">
      <div className="mx-auto px-20 text-center">
        <h2 className="text-4xl mb-8 tracking-wide">
          The Archive Sale: Up to <span className="text-[#C5A059]">50% Off</span>
        </h2>
        
        <div className="flex items-center justify-center gap-8">
          <TimeUnit value={timeLeft.days} label="Days" />
          <span className="text-2xl text-[#C5A059]">:</span>
          <TimeUnit value={timeLeft.hours} label="Hours" />
          <span className="text-2xl text-[#C5A059]">:</span>
          <TimeUnit value={timeLeft.minutes} label="Minutes" />
          <span className="text-2xl text-[#C5A059]">:</span>
          <TimeUnit value={timeLeft.seconds} label="Seconds" />
        </div>
      </div>
    </section>
  );
}

function TimeUnit({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <div className="text-5xl font-mono mb-2 text-[#C5A059] min-w-[4rem] text-center">
        {String(value).padStart(2, '0')}
      </div>
      <div className="text-sm tracking-widest uppercase text-[#F5F5F7]/60">
        {label}
      </div>
    </div>
  );
}
