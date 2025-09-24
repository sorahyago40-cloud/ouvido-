"use client";

import { useState, useEffect } from 'react';

const CountdownTimer = () => {
  const [timeLeft, setTimeLeft] = useState({
    minutes: 10,
    seconds: 0,
  });

  useEffect(() => {
    // This logic needs to run only on the client side to avoid hydration mismatch
    const targetTime = new Date().getTime() + 10 * 60 * 1000;

    const timer = setInterval(() => {
      const now = new Date().getTime();
      const difference = targetTime - now;

      if (difference > 0) {
        setTimeLeft({
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      } else {
        setTimeLeft({ minutes: 0, seconds: 0 });
        clearInterval(timer);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatNumber = (num: number) => num.toString().padStart(2, '0');

  return (
    <div 
      className="absolute top-0 left-0 right-0 z-20 py-3 text-center" 
      style={{ backgroundColor: '#2e435a', color: '#f8c257' }}
    >
      <div className="container mx-auto">
        <p className="text-lg font-bold uppercase mb-1">A oferta termina em:</p>
        <div className="grid grid-cols-2 gap-2 max-w-xs mx-auto">
          <div className="bg-primary/20 rounded-lg p-2">
            <div className="text-2xl font-black">{formatNumber(timeLeft.minutes)}</div>
            <div className="text-xs uppercase">Minutos</div>
          </div>
          <div className="bg-primary/20 rounded-lg p-2">
            <div className="text-2xl font-black">{formatNumber(timeLeft.seconds)}</div>
            <div className="text-xs uppercase">Segundos</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CountdownTimer;
