
import { useEffect, useState } from "react";
import { Clock, MapPin, CalendarDays } from "lucide-react";
import {
  getCountdown,
  formatEventDate,
  formatEventTime,
} from "../utils/eventUtils";

const units = [
  { key: "days", label: "Days" },
  { key: "hours", label: "Hours" },
  { key: "minutes", label: "Minutes" },
  { key: "seconds", label: "Seconds" },
];

export default function Countdown({ event }) {
  const [countdown, setCountdown] = useState(() =>
    event ? getCountdown(event) : null
  );

  useEffect(() => {
    if (!event) {
      setCountdown(null);
      return;
    }

    const updateCountdown = () => {
      setCountdown(getCountdown(event));
    };

    updateCountdown();

    const timer = window.setInterval(updateCountdown, 1000);

    return () => window.clearInterval(timer);
  }, [event]);

  if (!event) {
    return (
      <div className="flex h-full min-h-64 flex-col justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-700 p-6 text-white shadow-sm sm:p-8">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/15">
          <CalendarDays size={24} />
        </div>

        <h3 className="mt-6 text-2xl font-bold">Your next big moment awaits!</h3>

        <p className="mt-2 max-w-sm text-sm leading-6 text-indigo-100">
          You don't have any upcoming events. Create one and we'll count down
          to it right here.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-700 p-6 text-white shadow-sm sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-indigo-100">
            Your next upcoming event
          </p>
          <h3 className="mt-2 text-2xl font-bold">{event.title}</h3>
        </div>

        <div className="rounded-xl bg-white/15 px-3 py-2 text-xs font-semibold uppercase tracking-wide">
          Next event
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-indigo-100">
        <span className="flex items-center gap-2">
          <CalendarDays size={16} />
          {formatEventDate(event.date)}
        </span>

        <span className="flex items-center gap-2">
          <Clock size={16} />
          {formatEventTime(event.time)}
        </span>

        {event.location && (
          <span className="flex items-center gap-2">
            <MapPin size={16} />
            {event.location}
          </span>
        )}
      </div>

      <div className="mt-8 grid grid-cols-4 gap-2 sm:gap-4">
        {units.map((unit) => (
          <div
            key={unit.key}
            className="rounded-xl border border-white/15 bg-white/10 px-2 py-4 text-center sm:px-4"
          >
            <p className="text-2xl font-bold tabular-nums sm:text-4xl">
              {String(countdown?.[unit.key] ?? 0).padStart(2, "0")}
            </p>
            <p className="mt-2 text-[10px] font-medium uppercase tracking-wider text-indigo-100 sm:text-xs">
              {unit.label}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
