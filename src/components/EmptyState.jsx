
import { CalendarDays, Plus } from "lucide-react";
import { Link } from "react-router-dom";

export default function EmptyState({
  title = "No events yet",
  message = "Create your first event and start organizing your schedule.",
  showButton = true,
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
        <CalendarDays size={30} />
      </div>

      <h3 className="mt-5 text-lg font-bold text-slate-900">{title}</h3>

      <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">
        {message}
      </p>

      {showButton && (
        <Link
          to="/add-event"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
        >
          <Plus size={18} />
          Create an event
        </Link>
      )}
    </div>
  );
}
