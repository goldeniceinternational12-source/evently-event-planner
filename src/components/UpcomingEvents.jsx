
import { ArrowRight, CalendarDays } from "lucide-react";
import { Link } from "react-router-dom";
import { useEvents } from "../context/EventContext";
import EventCard from "./EventCard";
import EmptyState from "./EmptyState";

export default function UpcomingEvents() {
  const { upcomingEvents, deleteEvent } = useEvents();

  const displayedEvents = upcomingEvents.slice(0, 3);

  return (
    <section>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-slate-900">
            Upcoming Events
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Stay on top of what's coming next.
          </p>
        </div>

        <Link
          to="/events"
          className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 transition hover:text-indigo-800"
        >
          View all
          <ArrowRight size={17} />
        </Link>
      </div>

      {displayedEvents.length === 0 ? (
        <EmptyState
          title="No upcoming events"
          message="Your schedule is clear. Add an event to see it displayed here."
        />
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {displayedEvents.map((event) => (
            <EventCard
              key={event.id}
              event={event}
              onDelete={deleteEvent}
            />
          ))}
        </div>
      )}
    </section>
  );
}
