
import { useMemo, useState } from "react";
import { Search, CalendarDays, Plus, SlidersHorizontal } from "lucide-react";
import { Link } from "react-router-dom";
import { useEvents } from "../context/EventContext";
import { categories } from "../data/categories";
import EventCard from "../components/EventCard";
import EmptyState from "../components/EmptyState";

export default function Events() {
  const { upcomingEvents, deleteEvent } = useEvents();

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const filteredEvents = useMemo(() => {
    return upcomingEvents.filter((event) => {
      const matchesSearch =
        event.title.toLowerCase().includes(search.toLowerCase()) ||
        event.location.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        selectedCategory === "all" ||
        event.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [upcomingEvents, search, selectedCategory]);

  return (
    <div className="space-y-7">
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Your Upcoming Events
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Keep track of everything you have planned.
          </p>
        </div>

        <Link
          to="/add-event"
          className="inline-flex w-fit items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
        >
          <Plus size={18} />
          Add New Event
        </Link>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
        <div className="grid gap-4 md:grid-cols-[1fr_240px]">
          <div className="relative">
            <Search
              size={19}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search by event name or location..."
              className="w-full rounded-xl border border-slate-200 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
            />
          </div>

          <div className="relative">
            <SlidersHorizontal
              size={17}
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <select
              value={selectedCategory}
              onChange={(event) => setSelectedCategory(event.target.value)}
              className="w-full appearance-none rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm outline-none focus:border-indigo-500"
            >
              <option value="all">All categories</option>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <CalendarDays size={19} className="text-indigo-600" />
          <h2 className="font-bold text-slate-900">Event List</h2>
        </div>

        <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
          {filteredEvents.length}{" "}
          {filteredEvents.length === 1 ? "event" : "events"}
        </span>
      </div>

      {filteredEvents.length === 0 ? (
        upcomingEvents.length === 0 ? (
          <EmptyState
            title="Your calendar is clear"
            message="You don't have any upcoming events. Create one to get started."
          />
        ) : (
          <EmptyState
            title="No matching events"
            message="Try changing your search or selecting another category."
            showButton={false}
          />
        )
      ) : (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredEvents.map((event) => (
            <EventCard
              key={event.id}
              event={event}
              onDelete={deleteEvent}
            />
          ))}
        </div>
      )}
    </div>
  );
}
