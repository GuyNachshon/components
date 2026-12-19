# Calendar

A calendar with day, week and month views, navigation, a current time marker, and colored events with attendees that you can click.

- Group: Inputs
- Import: `import { Calendar } from "@guynachshon/components/Calendar";`
- Copy the source: `npx github:GuyNachshon/components add Calendar`
- Source: `src/Calendar.tsx`
- Theming: reads the `--oz-` tokens (see DESIGN.md)

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| events * | `CalendarEvent[]` |  |  |
| date * | `string` |  |  |
| today * | `string` |  |  |
| onDateChange * | `(date:string)=>void` |  |  |
| view | `CalendarView` |  |  |
| onViewChange | `(view:CalendarView)=>void` |  |  |
| days | `5\|7` |  |  |
| startHour | `number` |  |  |
| endHour | `number` |  |  |
| nowMinutes | `number` |  |  |
| onEventClick | `(event:CalendarEvent)=>void` |  |  |
| bar | `boolean` |  |  |
| motion | `boolean` | `true` |  |
| className | `string` |  |  |
| style | `CSSProperties & {[variable:`--${string}`]:string\|number}` |  |  |

`*` required.

## Example

From the gallery. The data is a shape to copy: replace it with the app's own.

```tsx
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
```
