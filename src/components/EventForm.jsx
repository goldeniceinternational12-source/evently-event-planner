
import { useState } from "react";
import {
  CalendarDays,
  Clock,
  MapPin,
  FileText,
  Tag,
  Type,
  ArrowLeft,
  Save,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { categories } from "../data/categories";
import { useEvents } from "../context/EventContext";

const initialForm = {
  title: "",
  date: "",
  time: "",
  category: "personal",
  location: "",
  description: "",
};

function getTodayDate() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export default function EventForm() {
  const [formData, setFormData] = useState(initialForm);
  const [error, setError] = useState("");

  const { addEvent } = useEvents();
  const navigate = useNavigate();

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));

    setError("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!formData.title.trim()) {
      setError("Please enter an event title.");
      return;
    }

    if (!formData.date || !formData.time) {
      setError("Please select both an event date and time.");
      return;
    }

    const [year, month, day] = formData.date.split("-").map(Number);
    const [hours, minutes] = formData.time.split(":").map(Number);
    const selectedDate = new Date(
      year,
      month - 1,
      day,
      hours,
      minutes
    );

    if (Number.isNaN(selectedDate.getTime())) {
      setError("Please enter a valid event date and time.");
      return;
    }

    if (selectedDate.getTime() <= Date.now()) {
      setError("Please select a future date and time.");
      return;
    }

    addEvent(formData);
    setFormData(initialForm);
    navigate("/events");
  };

  const inputClass =
    "mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10";

  const labelClass = "text-sm font-semibold text-slate-700";

  return (
    <div className="mx-auto max-w-3xl">
      <Link
        to="/"
        className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-indigo-600"
      >
        <ArrowLeft size={17} />
        Back to dashboard
      </Link>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-100 bg-gradient-to-r from-indigo-50 to-white px-6 py-7 sm:px-8">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm">
            <CalendarDays size={24} />
          </div>

          <h2 className="mt-4 text-xl font-bold text-slate-900 sm:text-2xl">
            Create a new event
          </h2>

          <p className="mt-2 text-sm leading-6 text-slate-500">
            Add the details below to keep your important moments organized.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 p-6 sm:p-8">
          {error && (
            <div
              role="alert"
              className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
            >
              {error}
            </div>
          )}

          {/* Event Title */}
          <div>
            <label htmlFor="title" className={labelClass}>
              <span className="flex items-center gap-2">
                <Type size={16} className="text-indigo-500" />
                Event Title *
              </span>
            </label>

            <input
              id="title"
              name="title"
              type="text"
              value={formData.title}
              onChange={handleChange}
              placeholder="e.g. Birthday Celebration"
              maxLength={100}
              className={inputClass}
              required
            />
          </div>

          {/* Date and Time */}
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="date" className={labelClass}>
                <span className="flex items-center gap-2">
                  <CalendarDays size={16} className="text-indigo-500" />
                  Event Date *
                </span>
              </label>

              <input
                id="date"
                name="date"
                type="date"
                min={getTodayDate()}
                value={formData.date}
                onChange={handleChange}
                className={inputClass}
                required
              />
            </div>

            <div>
              <label htmlFor="time" className={labelClass}>
                <span className="flex items-center gap-2">
                  <Clock size={16} className="text-indigo-500" />
                  Event Time *
                </span>
              </label>

              <input
                id="time"
                name="time"
                type="time"
                value={formData.time}
                onChange={handleChange}
                className={inputClass}
                required
              />
            </div>
          </div>

          {/* Category */}
          <div>
            <label htmlFor="category" className={labelClass}>
              <span className="flex items-center gap-2">
                <Tag size={16} className="text-indigo-500" />
                Event Category *
              </span>
            </label>

            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
              className={inputClass}
            >
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>

          {/* Location */}
          <div>
            <label htmlFor="location" className={labelClass}>
              <span className="flex items-center gap-2">
                <MapPin size={16} className="text-indigo-500" />
                Event Location
              </span>
            </label>

            <input
              id="location"
              name="location"
              type="text"
              value={formData.location}
              onChange={handleChange}
              placeholder="e.g. Port Harcourt, Rivers State"
              maxLength={150}
              className={inputClass}
            />
          </div>

          {/* Description */}
          <div>
            <label htmlFor="description" className={labelClass}>
              <span className="flex items-center gap-2">
                <FileText size={16} className="text-indigo-500" />
                Event Description
              </span>
            </label>

            <textarea
              id="description"
              name="description"
              rows={4}
              maxLength={1000}
              value={formData.description}
              onChange={handleChange}
              placeholder="Add some details about this event..."
              className={`${inputClass} resize-y`}
            />

            <p className="mt-2 text-right text-xs text-slate-400">
              {formData.description.length}/1000 characters
            </p>
          </div>

          {/* Buttons */}
          <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-6 sm:flex-row sm:justify-end">
            <Link
              to="/"
              className="inline-flex items-center justify-center rounded-xl border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
            >
              Cancel
            </Link>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
            >
              <Save size={18} />
              Save Event
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
