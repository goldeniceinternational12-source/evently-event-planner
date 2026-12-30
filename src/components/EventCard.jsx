
import { CalendarDays, Clock, MapPin, Trash2 } from "lucide-react";
import { formatEventDate, formatEventTime } from "../utils/eventUtils";
import { getCategory } from "../data/categories";

export default function EventCard({ event, onDelete }) {
  const category = getCategory(event.category);

  const handleDelete = () => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${event.title}"?`
    );

    if (confirmed) {
      onDelete(event.id);
    }
  };

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <span
            className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${category.color}`}
          >
            {category.name}
          </span>

          <h3 className="mt-3 break-words text-lg font-bold text-slate-900">
            {event.title}
          </h3>
        </div>

        <button
          type="button"
          onClick={handleDelete}
          aria-label={`Delete ${event.title}`}
          className="shrink-0 rounded-lg p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-600"
        >
          <Trash2 size={18} />
        </button>
      </div>

      {event.description && (
        <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-500">
          {event.description}
        </p>
      )}

      <div className="mt-5 space-y-3 border-t border-slate-100 pt-4">
        <p className="flex items-center gap-3 text-sm text-slate-600">
          <CalendarDays size={17} className="shrink-0 text-indigo-500" />
          {formatEventDate(event.date)}
        </p>

        <p className="flex items-center gap-3 text-sm text-slate-600">
          <Clock size={17} className="shrink-0 text-indigo-500" />
          {formatEventTime(event.time)}
        </p>

        {event.location && (
          <p className="flex items-center gap-3 text-sm text-slate-600">
            <MapPin size={17} className="shrink-0 text-indigo-500" />
            <span className="truncate">{event.location}</span>
          </p>
        )}
      </div>
    </article>
  );
}
