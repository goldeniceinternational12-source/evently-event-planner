
export function getEventDateTime(event) {
  if (!event?.date || !event?.time) {
    return new Date(NaN);
  }

  const [year, month, day] = event.date.split("-").map(Number);
  const [hours, minutes] = event.time.split(":").map(Number);

  return new Date(year, month - 1, day, hours, minutes);
}

export function isPastEvent(event, now = new Date()) {
  return getEventDateTime(event).getTime() < now.getTime();
}

export function getUpcomingEvents(events = [], now = new Date()) {
  return events
    .filter((event) => !isPastEvent(event, now))
    .sort(
      (a, b) =>
        getEventDateTime(a).getTime() - getEventDateTime(b).getTime()
    );
}

export function getPastEvents(events = [], now = new Date()) {
  return events
    .filter((event) => isPastEvent(event, now))
    .sort(
      (a, b) =>
        getEventDateTime(b).getTime() - getEventDateTime(a).getTime()
    );
}

export function formatEventDate(date) {
  if (!date) return "";

  const [year, month, day] = date.split("-").map(Number);
  const parsedDate = new Date(year, month - 1, day);

  if (Number.isNaN(parsedDate.getTime())) return "";

  return parsedDate.toLocaleDateString("en-US", {
    weekday: "short",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function formatEventTime(time) {
  if (!time) return "";

  const [hours, minutes] = time.split(":").map(Number);
  const parsedDate = new Date(2000, 0, 1, hours, minutes);

  if (Number.isNaN(parsedDate.getTime())) return "";

  return parsedDate.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });
}

export function getCountdown(event, now = new Date()) {
  if (!event) return null;

  const difference = getEventDateTime(event).getTime() - now.getTime();

  if (!Number.isFinite(difference) || difference <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      expired: true,
    };
  }

  const totalSeconds = Math.floor(difference / 1000);

  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
    expired: false,
  };
}
