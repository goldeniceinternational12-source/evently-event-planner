
import { History, Trash2, CalendarDays, Clock, MapPin } from "lucide-react";
import { useEvents } from "../context/EventContext";
import { formatEventDate, formatEventTime } from "../utils/eventUtils";
import { getCategory } from "../data/categories";
import EmptyState from "../components/EmptyState";

export default function PastEvents() {
  const { pastEvents, deleteEvent } = useEvents();

  const handleDelete = (event) => {
    const confirmed = window.confirm(
      `Delete "${event.title}" from your past events?`
    );

    if (confirmed) {
      deleteEvent(event.id);
    }
  };

  return (
    <div className="space-y-7">
      <section>
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
            <History size={24} />
          </div>

          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              Past Events
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Your history of completed events.
            </p>
          </div>
        </div>
      </section>

      <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div>
          <p className="text-sm text-slate-500">Completed events</p>
          <p className="mt-1 text-3xl font-bold text-slate-900">
            {pastEvents.length}
          </p>
        </div>

        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
          <CalendarDays size={23} />
        </div>
      </div>

      {pastEvents.length === 0 ? (
        <EmptyState
          title="No past events yet"
          message="Events will appear here automatically after their scheduled date and time have passed."
          showButton={false}
        />
      ) : (
        <div className="space-y-4">
          {pastEvents.map((event) => {
            const category = getCategory(event.category);

            return (
              <article
                key={event.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${category.color}`}
                      >
                        {category.name}
                      </span>

                      <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-500">
                        Completed
                      </span>
                    </div>

                    <h3 className="mt-3 break-words text-lg font-bold text-slate-900">
                      {event.title}
                    </h3>

                    {event.description && (
                      <p className="mt-1 text-sm leading-6 text-slate-500">
                        {event.description}
                      </p>
                    )}

                    <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-sm text-slate-500">
                      <span className="flex items-center gap-2">
                        <CalendarDays size={16} className="text-indigo-500" />
                        {formatEventDate(event.date)}
                      </span>

                      <span className="flex items-center gap-2">
                        <Clock size={16} className="text-indigo-500" />
                        {formatEventTime(event.time)}
                      </span>

                      {event.location && (
                        <span className="flex items-center gap-2">
                          <MapPin size={16} className="text-indigo-500" />
                          {event.location}
                        </span>
                      )}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleDelete(event)}
                    className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-red-100 px-4 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-50"
                  >
                    <Trash2 size={17} />
                    Delete
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
