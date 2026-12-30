
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import useLocalStorage from "../hooks/useLocalStorage";
import {
  getUpcomingEvents,
  getPastEvents,
} from "../utils/eventUtils";

const EventContext = createContext(null);

function createEventId() {
  if (globalThis.crypto?.randomUUID) {
    return globalThis.crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

export function EventProvider({ children }) {
  const [events, setEvents] = useLocalStorage("evently-events", []);
  const [now, setNow] = useState(() => new Date());

  // Refresh event status so upcoming events become past events automatically.
  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(new Date());
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  const addEvent = (eventData) => {
    const newEvent = {
      id: createEventId(),
      title: eventData.title.trim(),
      date: eventData.date,
      time: eventData.time,
      category: eventData.category || "other",
      location: eventData.location?.trim() || "",
      description: eventData.description?.trim() || "",
      createdAt: new Date().toISOString(),
    };

    setEvents((currentEvents) => [...currentEvents, newEvent]);

    return newEvent;
  };

  const updateEvent = (eventId, updatedData) => {
    setEvents((currentEvents) =>
      currentEvents.map((event) =>
        event.id === eventId
          ? {
              ...event,
              ...updatedData,
              title: updatedData.title?.trim() ?? event.title,
              location:
                updatedData.location?.trim() ?? event.location,
              description:
                updatedData.description?.trim() ?? event.description,
              updatedAt: new Date().toISOString(),
            }
          : event
      )
    );
  };

  const deleteEvent = (eventId) => {
    setEvents((currentEvents) =>
      currentEvents.filter((event) => event.id !== eventId)
    );
  };

  const upcomingEvents = useMemo(
    () => getUpcomingEvents(events, now),
    [events, now]
  );

  const pastEvents = useMemo(
    () => getPastEvents(events, now),
    [events, now]
  );

  const nextEvent = upcomingEvents[0] || null;

  const value = {
    events,
    addEvent,
    updateEvent,
    deleteEvent,
    upcomingEvents,
    pastEvents,
    nextEvent,
    totalEvents: events.length,
    upcomingCount: upcomingEvents.length,
    pastCount: pastEvents.length,
  };

  return (
    <EventContext.Provider value={value}>
      {children}
    </EventContext.Provider>
  );
}

export function useEvents() {
  const context = useContext(EventContext);

  if (!context) {
    throw new Error("useEvents must be used inside an EventProvider");
  }

  return context;
}
