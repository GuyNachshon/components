import { useState } from 'react';
import { Calendar, type CalendarView } from '@guynachshon/components/Calendar';
export default function Example() {
  const [date, setDate] = useState('2026-02-04');
  const [view, setView] = useState<CalendarView>('week');
  const [picked, setPicked] = useState('');
  return (
    <>
      <Calendar
        date={date}
        today="2026-02-04"
        nowMinutes={680}
        onDateChange={setDate}
        view={view}
        onViewChange={setView}
        events={[
          {
            id: 'planning',
            title: 'Sprint planning',
            start: '2026-02-04T10:00',
            end: '2026-02-04T11:30',
            tone: 'violet',
            people: [{ name: 'Maya' }, { name: 'Ari' }],
          },
          {
            id: 'review',
            title: 'Design critique',
            start: '2026-02-05T14:00',
            end: '2026-02-05T15:30',
            tone: 'red',
          },
        ]}
        onEventClick={(event) => setPicked(event.id)}
      />
      <output aria-label="Calendar state">
        {date} {view} {picked}
      </output>
    </>
  );
}
