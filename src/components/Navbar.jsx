
import { Menu, Plus } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const pageTitles = {
  "/": {
    title: "Dashboard",
    subtitle: "Here's what's happening with your events.",
  },
  "/events": {
    title: "All Events",
    subtitle: "View and manage all your scheduled events.",
  },
  "/add-event": {
    title: "Create Event",
    subtitle: "Add something important to your calendar.",
  },
  "/past-events": {
    title: "Past Events",
    subtitle: "Look back at events that have already passed.",
  },
};

export default function Navbar({ onMenuClick }) {
  const location = useLocation();

  const page =
    pageTitles[location.pathname] || {
      title: "Evently",
      subtitle: "Manage your important moments.",
    };

  return (
    <header className="sticky top-0 z-30 flex min-h-20 items-center justify-between gap-4 border-b border-slate-200 bg-white/90 px-4 backdrop-blur-md sm:px-6 lg:px-8">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open navigation menu"
          className="rounded-xl p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
        >
          <Menu size={22} />
        </button>

        <div>
          <h2 className="text-lg font-bold text-slate-900 sm:text-xl">
            {page.title}
          </h2>
          <p className="hidden text-sm text-slate-500 sm:block">
            {page.subtitle}
          </p>
        </div>
      </div>

      <Link
        to="/add-event"
        className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-indigo-600 px-3 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 sm:px-4"
      >
        <Plus size={18} />
        <span className="hidden sm:inline">New Event</span>
        <span className="sm:hidden">Create</span>
      </Link>
    </header>
  );
}
