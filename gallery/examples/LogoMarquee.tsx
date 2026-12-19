'use client';
import { LogoMarquee } from '@guynachshon/components/LogoMarquee';

export default function Example() {
  return (
    <LogoMarquee
      logos={['Atlas', 'Fieldnote', 'Outline', 'Studio'].map((name) => ({
        name,
        svg: <span style={{ fontSize: 20, fontWeight: 600 }}>{name}</span>,
      }))}
    />
  );
}
