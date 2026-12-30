
import { Link } from "react-router-dom";
import { ArrowLeft, CalendarX } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-[65vh] flex-col items-center justify-center px-5 text-center">
      <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-indigo-50 text-indigo-600">
        <CalendarX size={38} />
      </div>

      <p className="mt-6 text-sm font-bold uppercase tracking-widest text-indigo-600">
        Error 404
      </p>

      <h1 className="mt-2 text-4xl font-bold text-slate-900">
        Page not found
      </h1>

      <p className="mt-3 max-w-md text-sm leading-6 text-slate-500">
        Sorry, we couldn't find the page you're looking for. It may have been
        moved or doesn't exist.
      </p>

      <Link
        to="/"
        className="mt-7 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
      >
        <ArrowLeft size={18} />
        Back to Dashboard
      </Link>
    </div>
  );
}
