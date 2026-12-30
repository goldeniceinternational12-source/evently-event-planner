
import { CalendarDays, Clock, CheckCircle2 } from "lucide-react";
import { useEvents } from "../context/EventContext";

const stats = [
  {
    key: "totalEvents",
    label: "Total Events",
    icon: CalendarDays,
    iconStyle: "bg-indigo-50 text-indigo-600",
    description: "All your events",
  },
  {
    key: "upcomingCount",
    label: "Upcoming Events",
    icon: Clock,
    iconStyle: "bg-emerald-50 text-emerald-600",
    description: "Still to come",
  },
  {
    key: "pastCount",
    label: "Past Events",
    icon: CheckCircle2,
    iconStyle: "bg-amber-50 text-amber-600",
    description: "Already completed",
  },
];

export default function DashboardStats() {
  const eventData = useEvents();

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <div
            key={stat.key}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  {stat.label}
                </p>
                <p className="mt-3 text-3xl font-bold text-slate-900">
                  {eventData[stat.key]}
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  {stat.description}
                </p>
              </div>

              <div
                className={`flex h-11 w-11 items-center justify-center rounded-xl ${stat.iconStyle}`}
              >
                <Icon size={21} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
