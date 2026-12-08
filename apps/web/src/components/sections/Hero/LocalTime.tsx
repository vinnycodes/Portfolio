'use client';

import { useEffect, useState } from 'react';

/**
 * Current time in `timeZone` (e.g. "9:41 PM PST"), refreshed every 30s.
 * Empty on the server and first render so hydration always matches; the
 * leading "·" only appears once there is a time.
 */
export function LocalTime({ timeZone }: { timeZone: string }) {
  const [time, setTime] = useState('');

  useEffect(() => {
    const format = new Intl.DateTimeFormat('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      timeZone,
      timeZoneName: 'short',
    });
    const tick = () => setTime(format.format(new Date()));
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, [timeZone]);

  return (
    <em className="ml-1.5 not-italic opacity-70 not-empty:before:content-['·_']">
      {time}
    </em>
  );
}
