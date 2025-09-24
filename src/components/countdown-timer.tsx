"use client";

import { useState, useEffect } from 'react';

const CountdownTimer = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date();
      const tomorrow = new Date(now);
      tomorrow.setDate(tomorrow.getDate() + 1);
      tomorrow.setHours(0, 0, 0, 0);

      const difference = +tomorrow - +now;

      let timeLeft = {};

      if (difference > 0) {
        timeLeft = {
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        };
      }
      return timeLeft;
    };

    const timer = setInterval(() => {
      const newTimeLeft = calculateTimeLeft();
      if (Object.keys(newTimeLeft).length) {
        setTimeLeft(newTimeLeft);
      } else {
        clearInterval(timer);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatNumber = (num: number) => num.toString().padStart(2, '0');

  return (
    <div className="bg-accent text-accent-foreground py-4 text-center">
      <div className="container mx-auto">
        <p className="text-xl md:text-2xl font-bold uppercase mb-2">A oferta termina em:</p>
        <div className="grid grid-cols-4 gap-2 md:gap-4 max-w-sm mx-auto">
          <div className="bg-primary/20 rounded-lg p-3">
            <div className="text-3xl md:text-5xl font-black">{formatNumber(timeLeft.days)}</div>
            <div className="text-xs uppercase">Dias</div>
          </div>
          <div className="bg-primary/20 rounded-lg p-3">
            <div className="text-3xl md:text-5xl font-black">{formatNumber(timeLeft.hours)}</div>
            <div className="text-xs uppercase">Horas</div>
          </div>
          <div className="bg-primary/20 rounded-lg p-3">
            <div className="text-3xl md:text-5xl font-black">{formatNumber(timeLeft.minutes)}</div>
            <div className="text-xs uppercase">Minutos</div>
          </div>
          <div className="bg-primary/20 rounded-lg p-3">
            <div className="text-3xl md:text-5xl font-black">{formatNumber(timeLeft.seconds)}</div>
            <div className="text-xs uppercase">Segundos</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CountdownTimer;
