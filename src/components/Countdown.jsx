import invitation from '../data/invitation';
import { useEffect, useState } from 'react';

const { day, month, year, time } = invitation.weddingDate;

const [hours, minutes] = time.split(':').map(Number);

const WEDDING_DATE = new Date(
  year,
  month - 1,
  day,
  hours,
  minutes,
  0
);

function getTimeLeft() {
  const difference = WEDDING_DATE.getTime() - Date.now();

  if (difference <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / (1000 * 60)) % 60),
    seconds: Math.floor((difference / 1000) % 60),
  };
}

function Countdown() {
  const [timeLeft, setTime] = useState(getTimeLeft);

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(getTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

const items = [
  { value: timeLeft.days, label: 'Days' },
  { value: timeLeft.hours, label: 'Hours' },
  { value: timeLeft.minutes, label: 'Minutes' },
  { value: timeLeft.seconds, label: 'Seconds' },
];

  return (
    <section className="count-sec" id="countdownSec">
      <div className="countdown">
        {items.map((item) => (
          <div className="cd" key={item.label}>
            <span className="cn">
              {String(item.value).padStart(2, '0')}
            </span>
            <span className="cl">{item.label}</span>
          </div>
        ))}
      </div>

      <div className="cal-add">
        <a
          className="btn btn-ghost"
href={`https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(`${invitation.groom} & ${invitation.bride} Wedding`)}&dates=${year}${String(month).padStart(2, '0')}${String(day).padStart(2, '0')}T${time.replace(':', '')}00/${year}${String(month).padStart(2, '0')}${String(day).padStart(2, '0')}T${String((hours + 1) % 24).padStart(2, '0')}${String(minutes).padStart(2, '0')}00`}
          target="_blank"
          rel="noopener noreferrer"
        >
          <span>▦</span>
          <span>Add to calendar</span>
        </a>
      </div>
    </section>
  );
}

export default Countdown;
