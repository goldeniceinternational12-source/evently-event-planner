
import { Link } from "react-router-dom";
import { Plus, CalendarDays, ArrowRight } from "lucide-react";
import DashboardStats from "../components/DashboardStats";
import Countdown from "../components/Countdown";
import UpcomingEvents from "../components/UpcomingEvents";
import { useEvents } from "../context/EventContext";

export default function Dashboard() {
  const { nextEvent } = useEvents();

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-medium text-indigo-600">
            Welcome to Evently
          </p>

          <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Make today count.
          </h1>

          <p className="mt-2 text-sm text-slate-500 sm:text-base">
            Organize your events and make every moment memorable.
          </p>
        </div>

        <Link
          to="/add-event"
          className="inline-flex w-fit items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
        >
          <Plus size={19} />
          Create New Event
        </Link>
      </section>

      {/* Statistics */}
      <DashboardStats />

      {/* Next Event Countdown */}
      <section>
        <div className="mb-4 flex items-center gap-2">
          <CalendarDays size={20} className="text-indigo-600" />

          <h2 className="text-lg font-bold text-slate-900">
            Event Countdown
          </h2>
        </div>

        <Countdown event={nextEvent} />
      </section>

      {/* Upcoming Events */}
      <UpcomingEvents />

      {/* Bottom Action */}
      <section className="flex flex-col justify-between gap-4 rounded-2xl border border-indigo-100 bg-indigo-50 p-5 sm:flex-row sm:items-center sm:p-6">
        <div>
          <h3 className="font-bold text-slate-900">
            Have something coming up?
          </h3>

          <p className="mt-1 text-sm text-slate-600">
            Add it to Evently so you never forget an important moment.
          </p>
        </div>

        <Link
          to="/add-event"
          className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-indigo-700 transition hover:text-indigo-900"
        >
          Add an event
          <ArrowRight size={17} />
        </Link>
      </section>
    </div>
  );
}
